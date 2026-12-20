'use client';

import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface Comment {
  id: number;
  name: string;
  content: string;
  created_at: string;
}

export default function MomentComments({ momentId }: { momentId: string }) {
  const [open, setOpen] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [website, setWebsite] = useState(''); // 蜜罐字段，正常用户看不到
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from('moment_comments')
      .select('id, name, content, created_at')
      .eq('moment_id', momentId)
      .order('created_at', { ascending: true });

    if (!error && data) setComments(data as Comment[]);
  }, [momentId]);

  useEffect(() => {
    if (open) load();
  }, [open, load]);

  const submit = async () => {
    if (website) return; // 蜜罐命中，静默丢弃
    const text = content.trim();
    if (!text) return;

    setBusy(true);
    setMessage('');
    const author = name.trim() || '匿名';
    const { error } = await supabase
      .from('moment_comments')
      .insert({ moment_id: momentId, name: author, content: text });

    setBusy(false);
    if (error) {
      setMessage('发送失败，请稍后再试');
    } else {
      setContent('');
      await load();
    }
  };

  return (
    <div className="moment-comments">
      <button
        type="button"
        className="moment-cmt-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {open ? '收起评论' : comments.length > 0 ? `评论（${comments.length}）` : '评论'}
      </button>

      {open && (
        <div className="comment-panel">
          {comments.length === 0 ? (
            <p className="comment-empty">还没有评论，说点什么吧。</p>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="comment-item">
                <span className="comment-name">{comment.name}</span>
                <span className="comment-content">{comment.content}</span>
              </div>
            ))
          )}

          <div className="comment-form">
            <input
              type="text"
              className="comment-name-input"
              placeholder="昵称（可选）"
              value={name}
              maxLength={24}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              className="honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
            <textarea
              className="comment-textarea"
              placeholder="写点评论…"
              value={content}
              maxLength={500}
              onChange={(e) => setContent(e.target.value)}
            />
            <button
              type="button"
              className="comment-submit"
              onClick={submit}
              disabled={busy || !content.trim()}
            >
              {busy ? '发送中…' : '发送'}
            </button>
          </div>

          {message && <p className="comment-msg">{message}</p>}
        </div>
      )}
    </div>
  );
}
