import { supabase } from './supabase';
import type { Msg } from './format';

// 读取留言列表（按时间倒序，limit 条）
export async function fetchMessages(limit: number): Promise<Msg[]> {
  const { data, error } = await supabase
    .from('messages')
    .select('id, name, content, created_at')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error || !data) return [];
  return data as Msg[];
}
