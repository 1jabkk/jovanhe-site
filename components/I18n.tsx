'use client';

import { useLang } from '@/components/LanguageProvider';

/**
 * 内联双语文案组件：在服务端组件里也能用（客户端状态决定显示哪一版）。
 * 用法：<I18n zh="随笔" en="Posts" />
 */
export default function I18n({ zh, en }: { zh: string; en: string }) {
  const { lang } = useLang();
  return <>{lang === 'zh' ? zh : en}</>;
}
