import { describe, it, expect } from 'vitest';
import { buildTree } from '../comments';
import type { CommentRow } from '../comments';

const base = {
  moment_id: 'm1',
  reply_to: null,
  name: 'a',
  content: 'x',
  created_at: '2026-01-01T00:00:00Z',
};

describe('buildTree（评论树）', () => {
  it('空数组返回空树', () => {
    expect(buildTree([])).toEqual([]);
  });

  it('顶层评论与嵌套回复正确分组', () => {
    const rows: CommentRow[] = [
      { ...base, id: 1, parent_id: null },
      { ...base, id: 2, parent_id: null },
      { ...base, id: 3, parent_id: 1 },
      { ...base, id: 4, parent_id: 1 },
      { ...base, id: 5, parent_id: 3 },
    ];
    const tree = buildTree(rows);
    expect(tree.map((n) => n.id)).toEqual([1, 2]);
    expect(tree[0].children.map((n) => n.id)).toEqual([3, 4]);
    expect(tree[0].children[0].children.map((n) => n.id)).toEqual([5]);
  });

  it('parent_id 指向不存在节点时归为顶层（容错）', () => {
    const rows: CommentRow[] = [{ ...base, id: 1, parent_id: 999 }];
    const tree = buildTree(rows);
    expect(tree.map((n) => n.id)).toEqual([1]);
  });
});
