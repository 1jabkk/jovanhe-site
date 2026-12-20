import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: {
    default: 'Jovan He',
    template: '%s · Jovan He',
  },
  description: 'Jovan He 的个人网站：记录文章、生活片段，以及正在学习和创造的东西。',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="site-bg" aria-hidden="true" />

        <SiteHeader />

        <main>{children}</main>

        <SiteFooter />
      </body>
    </html>
  );
}
