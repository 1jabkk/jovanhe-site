'use client';

import { useEffect, useState } from 'react';
import I18n from '@/components/I18n';
import { fmtTime, type Msg } from '@/lib/format';
import { fetchMessages } from '@/lib/messages';

export default function RecentMessages() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const msgs = await fetchMessages(5);
      if (!cancelled) setMessages(msgs);
      if (!cancelled) setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!loaded) {
    return <div className="muted" style={{ fontSize: '13px' }}><I18n zh="加载中…" en="Loading…" /></div>;
  }
  if (messages.length === 0) {
    return <div className="muted" style={{ fontSize: '13px' }}><I18n zh="还没有留言。" en="No messages yet." /></div>;
  }

  return (
    <>
      {messages.map((m) => (
        <div key={m.id} className="message-item">
          <div className="message-head">
            <span className="message-name">{m.name}</span>
            <span className="message-time">{fmtTime(m.created_at)}</span>
          </div>
          <div className="message-text">{m.content}</div>
        </div>
      ))}
    </>
  );
}
