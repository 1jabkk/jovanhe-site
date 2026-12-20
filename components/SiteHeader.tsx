'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTheme, ACCENT_DOTS } from '@/components/ThemeProvider';
import { useLang } from '@/components/LanguageProvider';

const NAV_LABELS: Record<'zh' | 'en', Record<string, string>> = {
  zh: {
    '/': '首页',
    '/posts': '随笔',
    '/moments': '动态',
    '/guestbook': '留言板',
    '/friends': '友链',
    '/about': '关于',
  },
  en: {
    '/': 'Home',
    '/posts': 'Posts',
    '/moments': 'Moments',
    '/guestbook': 'Guestbook',
    '/friends': 'Friends',
    '/about': 'About',
  },
};

const navItems = [
  { href: '/' },
  { href: '/posts' },
  { href: '/moments' },
  { href: '/guestbook' },
  { href: '/friends' },
  { href: '/about' },
];

// 移动端底部标签栏（5 个；「关于」放入顶部菜单）
const dockItems = [
  {
    href: '/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
      </svg>
    ),
  },
  {
    href: '/posts',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5" />
        <path d="M9 13h6M9 17h6" />
      </svg>
    ),
  },
  {
    href: '/moments',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
  {
    href: '/guestbook',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.3 0-2.6-.3-3.7-.8L3 21l1.8-5.8A8.5 8.5 0 1 1 21 11.5z" />
      </svg>
    ),
  },
  {
    href: '/friends',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
];

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

const SearchIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const ThemeIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

const MenuIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

const CloseIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export default function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { theme, toggleMode, setAccent, bgOpacity, bgBlur, setBgOpacity, setBgBlur } = useTheme();
  const { lang, toggleLang } = useLang();
  const isLight = theme.startsWith('light');

  // 首页（landing）是整屏封面，不显示导航
  if (pathname === '/') return null;

  return (
    <>
      <header className="site-header">
        <div className="nav-capsule">
          <a href="/" className="brand">
            Jovan He
          </a>

          <nav className="nav-links" aria-label="主导航">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={isActive(pathname, item.href) ? 'nav-link active' : 'nav-link'}
              >
                {NAV_LABELS[lang][item.href]}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-icon"
              disabled
              title={lang === 'zh' ? '搜索（开发中）' : 'Search (coming soon)'}
              aria-label={lang === 'zh' ? '搜索（开发中）' : 'Search (coming soon)'}
            >
              {SearchIcon}
            </button>
            <button
              type="button"
              className="nav-icon"
              onClick={toggleMode}
              title={isLight ? (lang === 'zh' ? '切换到深色' : 'Switch to dark') : (lang === 'zh' ? '切换到浅色' : 'Switch to light')}
              aria-label={isLight ? (lang === 'zh' ? '切换到深色' : 'Switch to dark') : (lang === 'zh' ? '切换到浅色' : 'Switch to light')}
            >
              {isLight ? MoonIcon : ThemeIcon}
            </button>
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLang}
              title={lang === 'zh' ? '切换到 English' : '切换到中文'}
              aria-label={lang === 'zh' ? '切换到 English' : '切换到中文'}
            >
              中 / EN
            </button>
            <button
              type="button"
              className="nav-icon nav-menu-btn"
              aria-label={lang === 'zh' ? '打开菜单' : 'Open menu'}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              {MenuIcon}
            </button>
          </div>
        </div>

        {drawerOpen && (
          <div className="nav-drawer-layer" role="presentation" onClick={() => setDrawerOpen(false)}>
            <aside
              className="nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={lang === 'zh' ? '菜单' : 'Menu'}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="nav-drawer-head">
                <span className="nav-drawer-brand">Jovan He</span>
                <button
                  type="button"
                  className="nav-drawer-close"
                  aria-label={lang === 'zh' ? '关闭菜单' : 'Close menu'}
                  onClick={() => setDrawerOpen(false)}
                >
                  {CloseIcon}
                </button>
              </div>
              <nav className="nav-drawer-nav" aria-label="侧栏导航">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className={isActive(pathname, item.href) ? 'nav-drawer-link active' : 'nav-drawer-link'}
                    onClick={() => setDrawerOpen(false)}
                  >
                    {NAV_LABELS[lang][item.href]}
                  </a>
                ))}
              </nav>
              <div className="nav-drawer-divider" />
              <div className="nav-drawer-tools">
                <div className="drawer-theme">
                  <div className="drawer-theme-row">
                    <span className="drawer-theme-label">{lang === 'zh' ? '主题' : 'Theme'}</span>
                    <button type="button" className="drawer-theme-mode" onClick={toggleMode}>
                      {isLight ? (lang === 'zh' ? '浅色' : 'Light') : (lang === 'zh' ? '深色' : 'Dark')}
                    </button>
                  </div>
                  <div className="color-wheel">
                    {ACCENT_DOTS.map((d, i) => {
                      const angle = (i / ACCENT_DOTS.length) * 360;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          className={`wheel-dot${theme.endsWith(d.id) ? ' active' : ''}`}
                          style={{
                            backgroundColor: d.color,
                            transform: `rotate(${angle}deg) translateY(-50px) rotate(${-angle}deg)`,
                          }}
                          onClick={() => setAccent(d.id)}
                          title={lang === 'zh' ? d.name.zh : d.name.en}
                          aria-label={lang === 'zh' ? `配色 ${d.name.zh}` : `Accent ${d.name.en}`}
                        />
                      );
                    })}
                  </div>
                  <div className="drawer-slider">
                    <label className="drawer-slider-row">
                      <span className="drawer-slider-label">{lang === 'zh' ? '背景模糊' : 'Blur'}</span>
                      <input
                        type="range"
                        min={0}
                        max={30}
                        step={1}
                        value={bgBlur}
                        onChange={(e) => setBgBlur(Number(e.target.value))}
                        aria-label={lang === 'zh' ? '背景模糊度' : 'Background blur'}
                      />
                      <span className="drawer-slider-val">{bgBlur}px</span>
                    </label>
                    <label className="drawer-slider-row">
                      <span className="drawer-slider-label">{lang === 'zh' ? '背景透明' : 'Opacity'}</span>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={1}
                        value={Math.round(bgOpacity * 100)}
                        onChange={(e) => setBgOpacity(Number(e.target.value) / 100)}
                        aria-label={lang === 'zh' ? '背景透明度' : 'Background opacity'}
                      />
                      <span className="drawer-slider-val">{Math.round(bgOpacity * 100)}%</span>
                    </label>
                  </div>
                </div>
                <button type="button" className="nav-drawer-tool" onClick={toggleLang}>
                  {lang === 'zh' ? '切换到 English' : '切换到中文'}
                </button>
              </div>
            </aside>
          </div>
        )}
      </header>

      <nav className="mobile-dock" aria-label="移动端导航">
        {dockItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={isActive(pathname, item.href) ? 'dock-item active' : 'dock-item'}
          >
            {item.icon}
            <span>{NAV_LABELS[lang][item.href]}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
