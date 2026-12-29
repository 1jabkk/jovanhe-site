'use client';

import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useLang } from '@/components/LanguageProvider';
import { fmtTime } from '@/lib/format';
import { fetchPostComments, type PostComment } from '@/lib/postComments';
import { useHoneypot } from '@/lib/useHoneypot';
import { canSubmit, markSubmit } from '@/lib/submitCooldown';

export default function PostComments({ postId }: { postId: string }) {
  const { lang } = useLang();
  const [comments, setComments] = useState<PostComment[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const { website, setWebsite, hit } = useHoneypot();
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');

  const load = useCallback(async () => {
    setComments(await fetchPostComments(postId, 50));
    setLoaded(true);
  }, [postId]);

  useEffect(() => {
    load();
  }, [load]);

  const submit = async () => {
    const text = content.trim();
    if (!text) return;
    if (hit) return; // 蜜罐命中：静默丢弃
    if (!canSubmit()) {
      setFeedback(lang === 'zh' ? '提交太频繁，请稍后再试' : 'Too frequent, please wait a moment');
      return;
    }
    setSubmitting(true);
    setFeedback('');

    const { error } = await supabase.from('post_comments').insert({
      post_id: postId,
      name: name.trim() || (lang === 'zh' ? '匿名' : 'Anonymous'),
      content: text,
    });

    if (error) {
      setFeedback(lang === 'zh' ? '发送失败，请稍后再试' : 'Failed to send, try again later');
      console.warn('[post-comments] 提交失败：', error);
    } else {
      markSubmit();
      setContent('');
      setFeedback(lang === 'zh' ? '已发送 ✓' : 'Sent ✓');
      await load();
    }
    setSubmitting(false);
  };

  return (
    <section className="panel post-comments">
      <h2 className="post-comments-title">{lang === 'zh' ? '评论' : 'Comments'}</h2>

      {/* 蜜罐：放在表单外，避免被 .msg-form 的样式波及 */}
      <input
        className="honeypot"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        placeholder="website"
        aria-hidden="true"
      />

      <div className="msg-form">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={24}
          placeholder={lang === 'zh' ? '你的昵称（可选）' : 'Your name (optional)'}
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={500}
          placeholder={lang === 'zh' ? '写下你的评论…（纯文本，暂不支持链接）' : 'Leave a comment… (plain text, links not supported yet)'}
        />
        <div className="msg-form-row">
          <span className="comment-msg">{feedback}</span>
          <button className="msg-submit" type="button" onClick={submit} disabled={submitting}>
            {submitting
              ? lang === 'zh'
                ? '发送中…'
                : 'Sending…'
              : lang === 'zh'
                ? '发送评论'
                : 'Comment'}
          </button>
        </div>
      </div>

      <div className="post-comment-list">
        {!loaded ? (
          <div className="msg-empty">{lang === 'zh' ? '加载中…' : 'Loading…'}</div>
        ) : comments.length === 0 ? (
          <div className="msg-empty">{lang === 'zh' ? '还没有评论，来抢沙发～' : 'No comments yet — be the first!'}</div>
        ) : (
          comments.map((m) => (
            <div key={m.id} className="message-item">
              <div className="message-head">
                <span className="message-name">{m.name}</span>
                <span className="message-time">{fmtTime(m.created_at)}</span>
              </div>
              <div className="message-text">{m.content}</div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
