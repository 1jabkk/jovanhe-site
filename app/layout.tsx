import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ThemeProvider from '@/components/ThemeProvider';
import LanguageProvider from '@/components/LanguageProvider';
import CursorGlow from '@/components/CursorGlow';

export const metadata: Metadata = {
  title: {
    default: 'Jovan He',
    template: '%s · Jovan He',
  },
  description: 'Jovan He 的个人网站：记录文章、生活片段，以及正在学习和创造的东西。',
};

// 在 React hydration 前应用主题，避免浅色/配色用户刷新时闪一下深色
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t&&/^(dark|light)-(violet|teal|pink|orange|purple|sky|red|yellow)$/.test(t)){document.documentElement.setAttribute('data-theme',t);}var o=localStorage.getItem('bg-opacity');if(o!==null){document.documentElement.style.setProperty('--bg-opacity',o);}var b=localStorage.getItem('bg-blur');if(b!==null){document.documentElement.style.setProperty('--bg-blur',b+'px');}if(location.pathname==='/'){document.documentElement.setAttribute('data-page','home');}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeProvider>
          <LanguageProvider>
            <div className="site-bg" aria-hidden="true" />
            <CursorGlow />
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
