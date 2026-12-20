'use client';

import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: '首页' },
  { href: '/posts', label: '文章' },
  { href: '/projects', label: '作品集' },
  { href: '/moments', label: '我的小窝' },
  { href: '/guestbook', label: '留言板' },
  { href: '/about', label: '关于' },
];

export default function SiteHeader() {
  const pathname = usePathname();

  // 首页（landing）是整屏封面，不显示导航
  if (pathname === '/') return null;

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a href="/" className="brand">
          Jovan He
        </a>
        <nav className="nav-links">
          {navItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <a
                key={item.href}
                href={item.href}
                className={active ? 'nav-link active' : 'nav-link'}
              >
                {item.label}
              </a>
            );
          })}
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
  );
}
