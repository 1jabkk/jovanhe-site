'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import I18n from '@/components/I18n';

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

export default function RecentMessages() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from('messages')
        .select('id, name, content, created_at')
        .order('created_at', { ascending: false })
        .limit(5);
      if (!cancelled && !error && data) setMessages(data as Msg[]);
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
