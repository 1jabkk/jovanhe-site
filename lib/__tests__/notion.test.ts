import { describe, it, expect } from 'vitest';
import { blockToHtmlSync, blocksToHtmlList } from '../notion';

type Block = Record<string, any>;

describe('blockToHtmlSync（Notion 块 → HTML）', () => {
  it('段落', () => {
    const b: Block = { type: 'paragraph', paragraph: { rich_text: [{ plain_text: '你好', annotations: {} }] } };
    expect(blockToHtmlSync(b, '')).toBe('<p>你好</p>');
  });

  it('标题', () => {
    const b: Block = { type: 'heading_2', heading_2: { rich_text: [{ plain_text: '标题', annotations: {} }] } };
    expect(blockToHtmlSync(b, '')).toBe('<h2>标题</h2>');
  });

  it('空段落渲染 <br />', () => {
    const b: Block = { type: 'paragraph', paragraph: { rich_text: [] } };
    expect(blockToHtmlSync(b, '')).toBe('<p><br /></p>');
  });

  it('代码块转义 HTML', () => {
    const b: Block = { type: 'code', code: { rich_text: [{ plain_text: '<div>&', annotations: {} }] } };
    expect(blockToHtmlSync(b, '')).toBe('<pre><code>&lt;div&gt;&amp;</code></pre>');
  });

  it('列表项', () => {
    const b: Block = { type: 'bulleted_list_item', bulleted_list_item: { rich_text: [{ plain_text: '项', annotations: {} }] } };
    expect(blockToHtmlSync(b, '')).toBe('<li>项</li>');
  });

  it('图片带 alt 与 lazy', () => {
    const b: Block = {
      type: 'image',
      image: { external: { url: 'https://x/y.png' }, caption: [{ plain_text: '封面', annotations: {} }] },
    };
    expect(blockToHtmlSync(b, '')).toBe('<img src="https://x/y.png" alt="封面" loading="lazy" />');
  });

  it('富文本 XSS 转义 + 加粗', () => {
    const b: Block = {
      type: 'paragraph',
      paragraph: { rich_text: [{ plain_text: '<script>', annotations: { bold: true } }] },
    };
    expect(blockToHtmlSync(b, '')).toBe('<p><strong>&lt;script&gt;</strong></p>');
  });
});

describe('blocksToHtmlList（list 合并）', () => {
  const render = async (b: Block) => blockToHtmlSync(b, '');

  it('连续 bulleted 合并成一个 ul', async () => {
    const blocks: Block[] = [
      { type: 'bulleted_list_item', bulleted_list_item: { rich_text: [{ plain_text: 'a', annotations: {} }] } },
      { type: 'bulleted_list_item', bulleted_list_item: { rich_text: [{ plain_text: 'b', annotations: {} }] } },
    ];
    expect(await blocksToHtmlList(blocks, render)).toBe('<ul><li>a</li><li>b</li></ul>');
  });

  it('bullet 与 numbered 分开成两个列表', async () => {
    const blocks: Block[] = [
      { type: 'bulleted_list_item', bulleted_list_item: { rich_text: [{ plain_text: 'a', annotations: {} }] } },
      { type: 'numbered_list_item', numbered_list_item: { rich_text: [{ plain_text: '1', annotations: {} }] } },
      { type: 'numbered_list_item', numbered_list_item: { rich_text: [{ plain_text: '2', annotations: {} }] } },
    ];
    expect(await blocksToHtmlList(blocks, render)).toBe('<ul><li>a</li></ul><ol><li>1</li><li>2</li></ol>');
  });

  it('段落与列表混排', async () => {
    const blocks: Block[] = [
      { type: 'paragraph', paragraph: { rich_text: [{ plain_text: 'p', annotations: {} }] } },
      { type: 'bulleted_list_item', bulleted_list_item: { rich_text: [{ plain_text: 'x', annotations: {} }] } },
    ];
    expect(await blocksToHtmlList(blocks, render)).toBe('<p>p</p><ul><li>x</li></ul>');
  });
});
