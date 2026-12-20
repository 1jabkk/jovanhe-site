'use client';

import { usePathname } from 'next/navigation';
import FooterInner from './FooterInner';

export default function SiteFooter() {
  const pathname = usePathname();

  // 首页（landing）的页脚在页面内部单独做成透明下滑样式
  if (pathname === '/') return null;

  return (
    <footer className="site-footer">
      <FooterInner />
    </footer>
  );
}
