import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ThemeProvider from '@/components/ThemeProvider';
import LanguageProvider from '@/components/LanguageProvider';
import { computeVars } from '@/lib/theme';

export const metadata: Metadata = {
  title: {
    default: 'Jovan He',
    template: '%s · Jovan He',
  },
  description: 'Jovan He 的个人网站：记录文章、生活片段，以及正在学习和创造的东西。',
};

// 在 React hydration 前应用主题（明暗 + 色相 + 饱和度 + 背景透明/模糊），避免刷新时闪一下默认色
const themeInitScript = `(function(){try{var d=document.documentElement,e=localStorage;var mode=e.getItem('theme')==='light'?'light':'dark';d.setAttribute('data-theme',mode);var h=parseInt(e.getItem('hue')||'232',10);if(isNaN(h))h=232;var sat=parseInt(e.getItem('sat')||'100',10);if(isNaN(sat))sat=100;var computeVars=${computeVars.toString()};var v=computeVars(h,sat,mode);var st=d.style;for(var k in v){if(Object.prototype.hasOwnProperty.call(v,k)){st.setProperty(k,v[k]);}}var o=e.getItem('bg-opacity');if(o!==null){st.setProperty('--bg-opacity',o);}var b=e.getItem('bg-blur');if(b!==null){st.setProperty('--bg-blur',b+'px');}if(location.pathname==='/'){d.setAttribute('data-page','home');}}catch(x){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeProvider>
          <LanguageProvider>
            <div className="site-bg" aria-hidden="true">
              <span className="site-bg-blur" />
            </div>
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
