import { Client, isFullPage } from '@notionhq/client';
import type { Moment, Post } from './types';

// 站点统计（About 页用）：只统计「已发布」的文章
export interface SiteStats {
  postCount: number;
  totalWords: number;
  latestPostDate: string | null;
}

// Notion SDK 返回的对象嵌套很深，这里用宽松结构取字段，避免一堆重复的类型断言
type RawRecord = Record<string, any>;

function createNotionClient(): Client | null {
  const token = process.env.NOTION_TOKEN;
  if (!token) return null;
  return new Client({ auth: token });
}

function richTextToPlain(rich: unknown): string {
  if (!Array.isArray(rich)) return '';
  return rich
    .map((item) => (item as { plain_text?: string }).plain_text ?? '')
    .join('');
}

function blockToText(block: RawRecord): string {
  const data = (block[block.type as string] ?? {}) as RawRecord;
  const parts = [
    richTextToPlain(data.rich_text),
    richTextToPlain(data.caption),
    typeof data.title === 'string' ? data.title : '',
  ];
  if (Array.isArray(data.cells)) {
    for (const cell of data.cells) parts.push(richTextToPlain(cell));
  }
  return parts.join('');
}

// 按「非空白字符数」统计，中文场景更直观
function countChars(text: string): number {
  return text.replace(/\s/g, '').length;
}

async function countPageWords(client: Client, blockId: string): Promise<number> {
  let total = 0;
  let cursor: string | undefined;

  do {
    const response = await client.blocks.children.list({
      block_id: blockId,
      start_cursor: cursor,
      page_size: 100,
    });

    for (const result of response.results) {
      const block = result as unknown as RawRecord;
      total += countChars(blockToText(block));
      if (block.has_children && typeof block.id === 'string') {
        total += await countPageWords(client, block.id);
      }
    }

    cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined;
  } while (cursor);

  return total;
}

// 读取页面正文：blocks 纯文本，多段用换行连接（含嵌套子块，图片块取 caption）
async function getPageText(client: Client, blockId: string): Promise<string> {
  const lines: string[] = [];
  let cursor: string | undefined;

  do {
    const response = await client.blocks.children.list({
      block_id: blockId,
      start_cursor: cursor,
      page_size: 100,
    });

    for (const result of response.results) {
      const block = result as unknown as RawRecord;
      const text = blockToText(block);
      if (text.trim()) lines.push(text);
      if (block.has_children && typeof block.id === 'string') {
        const childText = await getPageText(client, block.id);
        if (childText.trim()) lines.push(childText);
      }
    }

    cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined;
  } while (cursor);

  return lines.join('\n');
}

export async function getSiteStats(): Promise<SiteStats | null> {
  const client = createNotionClient();
  const databaseId = process.env.NOTION_DB_POSTS;
  if (!client || !databaseId) return null;

  try {
    const pages: RawRecord[] = [];
    let cursor: string | undefined;

    do {
      const response = await client.databases.query({
        database_id: databaseId,
        filter: { property: '状态', select: { equals: '已发布' } },
        start_cursor: cursor,
        page_size: 100,
      });

      for (const result of response.results) {
        if (isFullPage(result)) pages.push(result as unknown as RawRecord);
      }

      cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined;
    } while (cursor);

    let totalWords = 0;
    let latestPostDate: string | null = null;

    for (const page of pages) {
      const properties = (page.properties ?? {}) as RawRecord;
      const dateProperty = properties['日期'] as RawRecord | undefined;
      const date: string | null = dateProperty?.date?.start ?? null;

      if (date && (!latestPostDate || date > latestPostDate)) {
        latestPostDate = date;
      }

      totalWords += await countPageWords(client, page.id as string);
    }

    return { postCount: pages.length, totalWords, latestPostDate };
  } catch (error) {
    console.warn('[notion] 读取站点统计失败，About 页将显示占位数值：', error);
    return null;
  }
}

// 动态（朋友圈）：读「动态」库，按日期倒序
export async function getMoments(): Promise<Moment[]> {
  const client = createNotionClient();
  const databaseId = process.env.NOTION_DB_MOMENTS;
  if (!client || !databaseId) return [];

  try {
    const pages: RawRecord[] = [];
    let cursor: string | undefined;

    do {
      const response = await client.databases.query({
        database_id: databaseId,
        sorts: [{ property: '日期', direction: 'descending' }],
        start_cursor: cursor,
        page_size: 100,
      });

      for (const result of response.results) {
        if (isFullPage(result)) pages.push(result as unknown as RawRecord);
      }

      cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined;
    } while (cursor);

    return Promise.all(
      pages.map(async (page) => {
        const properties = (page.properties ?? {}) as RawRecord;

        // 正文 = 页面 body blocks（「内容」是页面标题，不作为正文）
        const content = await getPageText(client, page.id as string);

        const dateProperty = properties['日期'] as RawRecord | undefined;
        const date: string | null = dateProperty?.date?.start ?? null;

        return { id: page.id as string, content, date };
      }),
    );
  } catch (error) {
    console.warn('[notion] 读取动态失败：', error);
    return [];
  }
}

// 文章列表（随笔）：读「文章」库，只取「已发布」，按日期倒序
export async function getPosts(): Promise<Post[]> {
  const client = createNotionClient();
  const databaseId = process.env.NOTION_DB_POSTS;
  if (!client || !databaseId) return [];

  try {
    const pages: RawRecord[] = [];
    let cursor: string | undefined;

    do {
      const response = await client.databases.query({
        database_id: databaseId,
        filter: { property: '状态', select: { equals: '已发布' } },
        sorts: [{ property: '日期', direction: 'descending' }],
        start_cursor: cursor,
        page_size: 100,
      });

      for (const result of response.results) {
        if (isFullPage(result)) pages.push(result as unknown as RawRecord);
      }

      cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined;
    } while (cursor);

    return pages.map((page) => {
      const properties = (page.properties ?? {}) as RawRecord;

      const title = richTextToPlain((properties['标题'] as RawRecord | undefined)?.title);
      const summary = richTextToPlain((properties['摘要'] as RawRecord | undefined)?.rich_text);

      const tagsProperty = properties['标签'] as RawRecord | undefined;
      const tags = Array.isArray(tagsProperty?.multi_select)
        ? (tagsProperty.multi_select as Array<{ name?: string }>)
            .map((t) => t.name ?? '')
            .filter(Boolean)
        : [];

      const coverProperty = properties['封面'] as RawRecord | undefined;
      const coverFiles = Array.isArray(coverProperty?.files)
        ? (coverProperty.files as RawRecord[])
        : [];
      const firstFile = coverFiles[0] as RawRecord | undefined;
      const cover = firstFile?.file?.url ?? firstFile?.external?.url ?? null;

      const date = (properties['日期'] as RawRecord | undefined)?.date?.start ?? null;

      return { id: page.id as string, title, tags, summary, cover, date, contentHtml: '' };
    });
  } catch (error) {
    console.warn('[notion] 读取文章列表失败：', error);
    return [];
  }
}

// ===== 文章详情：blocks → HTML =====

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// 富文本 → 行内 HTML（bold/italic/code/删除线/链接）
function richTextToHtml(rich: unknown): string {
  if (!Array.isArray(rich)) return '';
  return rich
    .map((item) => {
      const it = item as RawRecord;
      let text = escapeHtml(it.plain_text ?? '');
      const annotations = it.annotations as RawRecord | undefined;
      if (annotations?.bold) text = `<strong>${text}</strong>`;
      if (annotations?.italic) text = `<em>${text}</em>`;
      if (annotations?.code) text = `<code>${text}</code>`;
      if (annotations?.strikethrough) text = `<s>${text}</s>`;
      if (it.href) text = `<a href="${escapeHtml(it.href)}" target="_blank" rel="noopener">${text}</a>`;
      return text;
    })
    .join('');
}

// 单个 block → HTML（含递归子块）
async function blockToHtml(client: Client, block: RawRecord): Promise<string> {
  const type = block.type as string;
  const data = (block[type] ?? {}) as RawRecord;
  const text = richTextToHtml(data.rich_text);

  let children = '';
  if (block.has_children && typeof block.id === 'string') {
    children = await blocksToHtml(client, block.id);
  }

  switch (type) {
    case 'paragraph':
      return `<p>${text || '<br />'}</p>`;
    case 'heading_1':
      return `<h1>${text}</h1>`;
    case 'heading_2':
      return `<h2>${text}</h2>`;
    case 'heading_3':
      return `<h3>${text}</h3>`;
    case 'bulleted_list_item':
    case 'numbered_list_item':
      return `<li>${text}${children}</li>`;
    case 'quote':
      return `<blockquote>${text}${children}</blockquote>`;
    case 'callout':
      return `<blockquote>${text}${children}</blockquote>`;
    case 'code':
      return `<pre><code>${escapeHtml(richTextToPlain(data.rich_text))}</code></pre>`;
    case 'image': {
      const url = (data.file?.url ?? data.external?.url ?? '') as string;
      const alt = escapeHtml(richTextToPlain(data.caption));
      return url ? `<img src="${escapeHtml(url)}" alt="${alt}" loading="lazy" />` : '';
    }
    case 'divider':
      return '<hr />';
    case 'toggle':
      return `<details><summary>${text || '展开'}</summary>${children}</details>`;
    default:
      return text ? `<p>${text}</p>` : '';
  }
}

// 一组 blocks → HTML；连续的 bulleted/numbered list 合并成 <ul>/<ol>
async function blocksToHtml(client: Client, blockId: string): Promise<string> {
  const blocks: RawRecord[] = [];
  let cursor: string | undefined;

  do {
    const response = await client.blocks.children.list({
      block_id: blockId,
      start_cursor: cursor,
      page_size: 100,
    });
    for (const result of response.results) {
      blocks.push(result as unknown as RawRecord);
    }
    cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined;
  } while (cursor);

  const out: string[] = [];
  let i = 0;
  while (i < blocks.length) {
    const type = blocks[i].type as string;
    if (type === 'bulleted_list_item' || type === 'numbered_list_item') {
      const tag = type === 'bulleted_list_item' ? 'ul' : 'ol';
      const items: string[] = [];
      while (i < blocks.length && blocks[i].type === type) {
        items.push(await blockToHtml(client, blocks[i]));
        i++;
      }
      out.push(`<${tag}>${items.join('')}</${tag}>`);
    } else {
      out.push(await blockToHtml(client, blocks[i]));
      i++;
    }
  }
  return out.join('');
}

// 单篇文章详情：属性 + 正文 HTML
export async function getPost(id: string): Promise<Post | null> {
  const client = createNotionClient();
  if (!client) return null;

  try {
    const pageResponse = await client.pages.retrieve({ page_id: id });
    if (!isFullPage(pageResponse)) return null;

    const page = pageResponse as unknown as RawRecord;

    const properties = (page.properties ?? {}) as RawRecord;

    const title = richTextToPlain((properties['标题'] as RawRecord | undefined)?.title);
    const summary = richTextToPlain((properties['摘要'] as RawRecord | undefined)?.rich_text);

    const tagsProperty = properties['标签'] as RawRecord | undefined;
    const tags: string[] = [];
    if (Array.isArray(tagsProperty?.multi_select)) {
      for (const t of tagsProperty.multi_select as RawRecord[]) {
        if (typeof t.name === 'string' && t.name) tags.push(t.name);
      }
    }

    const coverProperty = properties['封面'] as RawRecord | undefined;
    const coverFiles = Array.isArray(coverProperty?.files)
      ? (coverProperty.files as RawRecord[])
      : [];
    const firstFile = coverFiles[0] as RawRecord | undefined;
    const cover = firstFile?.file?.url ?? firstFile?.external?.url ?? null;

    const date = (properties['日期'] as RawRecord | undefined)?.date?.start ?? null;

    const contentHtml = await blocksToHtml(client, id);

    return { id, title, tags, summary, cover, date, contentHtml };
  } catch (error) {
    console.warn('[notion] 读取文章详情失败：', error);
    return null;
  }
}
