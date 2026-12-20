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
