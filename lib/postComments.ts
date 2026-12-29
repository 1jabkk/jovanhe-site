import { supabase } from './supabase';
import type { Msg } from './format';

// 文章评论：按文章 ID 读取 Supabase post_comments 表（字段与留言板一致）
export type PostComment = Msg;

export async function fetchPostComments(postId: string, limit: number): Promise<PostComment[]> {
  const { data, error } = await supabase
    .from('post_comments')
    .select('id, name, content, created_at')
    .eq('post_id', postId)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error || !data) return [];
  return data as PostComment[];
}
