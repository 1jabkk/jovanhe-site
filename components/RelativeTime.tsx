'use client';

import { useEffect, useState } from 'react';

function format(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const diff = Date.now() - date.getTime();
  const sec = Math.floor(diff / 1000);
  if (sec < 60) return '刚刚';
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} 分钟前`;
  const hour = Math.floor(min / 60);
  if (hour < 24) return `${hour} 小时前`;
  const day = Math.floor(hour / 24);
  if (day < 30) return `${day} 天前`;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function RelativeTime({ iso }: { iso: string }) {
  const [text, setText] = useState(() => format(iso));

  useEffect(() => {
    setText(format(iso));
    const timer = setInterval(() => setText(format(iso)), 60_000);
    return () => clearInterval(timer);
  }, [iso]);

  return <time dateTime={iso}>{text}</time>;
}
