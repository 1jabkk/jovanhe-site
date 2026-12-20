'use client';

import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useLang } from '@/components/LanguageProvider';

interface Msg {
  id: number;
  name: string;
  content: string;
  created_at: string;
}

function fmtTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${mm}-${dd} ${hh}:${mi}`;
}

export default function Guestbook() {
  const { lang } = useLang();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [website, setWebsite] = useState(''); // 蜜罐：机器人会填
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from('messages')
      .select('id, name, content, created_at')
      .order('created_at', { ascending: false })
      .limit(50);
    if (!error && data) setMessages(data as Msg[]);
    setLoaded(true);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const submit = async () => {
    const text = content.trim();
    if (!text) return;
    if (website) return; // 蜜罐命中：静默丢弃
    setSubmitting(true);
    setFeedback('');

    const { error } = await supabase.from('messages').insert({
      name: name.trim() || (lang === 'zh' ? '匿名' : 'Anonymous'),
      content: text,
    });

    if (error) {
      setFeedback(lang === 'zh' ? '发送失败，请稍后再试' : 'Failed to send, try again later');
      console.warn('[guestbook] 提交失败：', error);
    } else {
      setContent('');
      setFeedback(lang === 'zh' ? '已发送 ✓' : 'Sent ✓');
      await load();
    }
    setSubmitting(false);
  };

  return (
    <>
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
          placeholder={lang === 'zh' ? '写下你的留言…（纯文本，暂不支持链接）' : 'Leave a message… (plain text, links not supported yet)'}
        />
        <div className="msg-form-row">
          <span className="comment-msg">{feedback}</span>
          <button className="msg-submit" type="button" onClick={submit} disabled={submitting}>
            {submitting
              ? lang === 'zh'
                ? '发送中…'
                : 'Sending…'
              : lang === 'zh'
                ? '发送留言'
                : 'Send'}
          </button>
        </div>
      </div>

      <div className="panel guestbook-list-panel">
        {!loaded ? (
          <div className="msg-empty">{lang === 'zh' ? '加载中…' : 'Loading…'}</div>
        ) : messages.length === 0 ? (
          <div className="msg-empty">{lang === 'zh' ? '还没有留言，来抢沙发～' : 'No messages yet — be the first!'}</div>
        ) : (
          messages.map((m) => (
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
    </>
  );
}
