// 评论树（动态「朋友圈」用）：把扁平评论按 parent_id 组树，供 MomentThread 渲染嵌套回复
export interface CommentRow {
  id: number;
  moment_id: string;
  parent_id: number | null;
  reply_to: string | null;
  name: string;
  content: string;
  created_at: string;
}

export interface CommentNode extends CommentRow {
  children: CommentNode[];
}

export function buildTree(rows: CommentRow[]): CommentNode[] {
  const map = new Map<number, CommentNode>();
  for (const r of rows) map.set(r.id, { ...r, children: [] });
  const roots: CommentNode[] = [];
  for (const node of map.values()) {
    if (node.parent_id != null && map.has(node.parent_id)) {
      map.get(node.parent_id)!.children.push(node);
    } else {
      roots.push(node);
    }
  }
  return roots;
}
