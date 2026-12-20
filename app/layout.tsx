import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ThemeProvider from '@/components/ThemeProvider';
import LanguageProvider from '@/components/LanguageProvider';
import CursorGlow from '@/components/CursorGlow';
import CardSpotlight from '@/components/CardSpotlight';

export const metadata: Metadata = {
  title: {
    default: 'Jovan He',
    template: '%s · Jovan He',
  },
  description: 'Jovan He 的个人网站：记录文章、生活片段，以及正在学习和创造的东西。',
};

// 在 React hydration 前应用主题（明暗 + 色相 + 饱和度 + 背景透明/模糊），避免刷新时闪一下默认色
const themeInitScript = `(function(){try{var d=document.documentElement,e=localStorage;var mode=e.getItem('theme')==='light'?'light':'dark';d.setAttribute('data-theme',mode);var h=parseInt(e.getItem('hue')||'232',10);if(isNaN(h))h=232;h=((h%360)+360)%360;var h2=(h+40)%360;var sat=parseInt(e.getItem('sat')||'100',10);if(isNaN(sat))sat=100;sat=Math.min(100,Math.max(0,sat));var s=sat+'%';var l1,l2,a1,a2,pink;if(mode==='light'){l1='62%';l2='50%';a1='58%';a2='46%';pink='hsl('+((h+30)%360)+' '+s+' 58%)';}else{l1='78%';l2='84%';a1='72%';a2='73%';pink='hsl('+((h+30)%360)+' '+s+' 80%)';}var st=d.style;st.setProperty('--accent','hsl('+h+' '+s+' '+l1+')');st.setProperty('--accent-2','hsl('+h2+' '+s+' '+l2+')');st.setProperty('--grad','linear-gradient(135deg, hsl('+h+' '+s+' '+a1+'), hsl('+h2+' '+s+' '+a2+'))');st.setProperty('--grad-soft','linear-gradient(135deg, hsl('+h+' '+s+' '+a1+' / 0.9), hsl('+h2+' '+s+' '+a2+' / 0.9))');st.setProperty('--pink',pink);var o=e.getItem('bg-opacity');if(o!==null){st.setProperty('--bg-opacity',o);}var b=e.getItem('bg-blur');if(b!==null){st.setProperty('--bg-blur',b+'px');}if(location.pathname==='/'){d.setAttribute('data-page','home');}}catch(x){}})();`;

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
            <CursorGlow />
            <CardSpotlight />
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
