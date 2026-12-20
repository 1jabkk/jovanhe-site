import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Jovan He',
    template: '%s · Jovan He',
  },
  description: 'Jovan He 的个人网站：记录文章、生活片段，以及正在学习和创造的东西。',
};

const navItems = [
  { href: '/', label: '主页' },
  { href: '/posts', label: '文章' },
  { href: '/projects', label: '作品集' },
  { href: '/moments', label: '我的小窝' },
  { href: '/guestbook', label: '留言板' },
  { href: '/about', label: '关于' },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="site-bg" aria-hidden="true" />

        <header className="site-header">
          <div className="nav-wrap">
            <a href="/" className="brand">
              Jovan He
            </a>
            <nav className="nav-links">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </a>
              ))}
            </nav>

            {/* 全局中英切换按钮的预留位置（阶段 3 启用） */}
            <div className="nav-actions">
              <button
                type="button"
                className="lang-toggle"
                disabled
                title="中英切换（开发中）"
                aria-label="中英切换（开发中）"
              >
                中 / EN
              </button>
            </div>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <div className="footer-inner">
            <div>最后，欢迎你来访问我的网站，我会持续在网站上分享我的生活和学习经验。</div>
            <div>
              联系我：
              <a href="mailto:399104054@qq.com">399104054@qq.com</a> · GitHub{' '}
              <a href="https://github.com/1jabkk">@1jabkk</a>
            </div>
            <div style={{ marginTop: '8px', fontSize: '12px', opacity: 0.85 }}>
              © 2026 Jovan He · 用 Notion 书写，Cloudflare Pages 托管 · 图片素材均已注明来源
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
