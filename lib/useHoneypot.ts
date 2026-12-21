import { useState } from 'react';

// 蜜罐反垃圾：隐藏字段，机器人会填、人类不会。命中即静默丢弃提交。
export function useHoneypot() {
  const [website, setWebsite] = useState('');
  const hit = website.trim() !== '';
  return { website, setWebsite, hit };
}
