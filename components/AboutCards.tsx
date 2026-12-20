'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import type { SiteStats } from '@/lib/notion';

const SITE_START = '2026-11-01';

interface AboutCardsProps {
  stats: SiteStats | null;
}

function formatNumber(value: number): string {
  return value.toLocaleString('zh-CN');
}

export default function AboutCards({ stats }: AboutCardsProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [runningDays, setRunningDays] = useState<number | null>(null);

  useEffect(() => {
    const start = new Date(`${SITE_START}T00:00:00+08:00`).getTime();
    const elapsed = Math.floor((Date.now() - start) / 86_400_000) + 1;
    setRunningDays(Math.max(1, elapsed));
  }, []);

  const handleProfileClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('button, a')) return;
    if (window.getSelection()?.toString()) return;
    setProfileOpen((open) => !open);
  };

  return (
    <div className="about-bento">
      {/* 个人档案（点卡片或按钮展开详情） */}
      <section
        className={`about-card about-card--profile${profileOpen ? ' is-open' : ''}`}
        onClick={handleProfileClick}
      >
        <div className="about-card-head">
          <div>
            <p className="about-card-eyebrow">Profile</p>
            <h2 className="about-card-title">个人档案</h2>
          </div>
          <span className="about-pill">Jovan He</span>
        </div>

        <div className="about-profile">
          <div className="about-profile-avatar">
            <img src="/images/avatar.jpg" alt="Jovan He" />
          </div>
          <div className="about-profile-main">
            <p className="about-profile-name">Jovan He</p>
            <p className="about-profile-tagline">我总向往远方，想亲眼见见书本里的世界</p>
            <div className="about-profile-chips">
              <span className="about-chip">大一</span>
              <span className="about-chip">软件开发</span>
              <span className="about-chip">长沙</span>
            </div>
          </div>
        </div>

        <div className="about-expand" id="about-profile-details" data-open={profileOpen}>
          <div className="about-expand-inner">
            <dl className="about-facts">
              <div>
                <dt>生日</dt>
                <dd>2007.08.14</dd>
              </div>
              <div>
                <dt>爱好</dt>
                <dd>跑步 · 吉他 · 3D 建模</dd>
              </div>
              <div>
                <dt>座右铭</dt>
                <dd>保持创造，无限进步</dd>
              </div>
            </dl>
          </div>
        </div>

        <button
          type="button"
          className="about-expand-btn"
          aria-expanded={profileOpen}
          aria-controls="about-profile-details"
          onClick={() => setProfileOpen((open) => !open)}
        >
          <span>{profileOpen ? '收起档案' : '展开档案'}</span>
          <span className="about-expand-arrow" aria-hidden="true">
            ↓
          </span>
        </button>
      </section>

      {/* 运行统计 */}
      <section className="about-card about-card--stats">
        <div className="about-card-head">
          <div>
            <p className="about-card-eyebrow">Statistics</p>
            <h2 className="about-card-title">运行统计</h2>
          </div>
        </div>

        <div className="about-stats">
          <div className="about-stat">
            <strong>{runningDays ?? '—'}</strong>
            <span>已运行天数</span>
          </div>
          <div className="about-stat">
            <strong>{stats ? formatNumber(stats.postCount) : '—'}</strong>
            <span>文章（篇）</span>
          </div>
          <div className="about-stat">
            <strong>{stats ? formatNumber(stats.totalWords) : '—'}</strong>
            <span>总字数（字）</span>
          </div>
          <div className="about-stat">
            <strong className="about-stat-date">{stats?.latestPostDate ?? '—'}</strong>
            <span>最近发文</span>
          </div>
        </div>

        <p className="about-card-note">数据来自 Notion，随网站重建更新。</p>
      </section>

      {/* 本站信息 */}
      <section className="about-card about-card--info">
        <div className="about-card-head">
          <div>
            <p className="about-card-eyebrow">Site</p>
            <h2 className="about-card-title">本站信息</h2>
          </div>
        </div>

        <dl className="about-info">
          <div>
            <dt>建站时间</dt>
            <dd>2026-11-01</dd>
          </div>
          <div>
            <dt>内容来源</dt>
            <dd>Notion</dd>
          </div>
          <div>
            <dt>部署托管</dt>
            <dd>Cloudflare Pages</dd>
          </div>
          <div>
            <dt>源码</dt>
            <dd>
              <a href="https://github.com/1jabkk/jovanhe-site" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </dd>
          </div>
        </dl>

        <div className="about-tech">
          <span className="tag">Next.js</span>
          <span className="tag">Notion API</span>
          <span className="tag">Supabase</span>
          <span className="tag">Cloudflare Pages</span>
        </div>
      </section>

      {/* 联系我 */}
      <section className="about-card about-card--contact">
        <div className="about-card-head">
          <div>
            <p className="about-card-eyebrow">Contact</p>
            <h2 className="about-card-title">联系我</h2>
          </div>
        </div>

        <div className="about-contact-list">
          <a href="mailto:399104054@qq.com" className="about-link-row">
            <span className="about-link-label">邮箱</span>
            <span className="about-link-value">399104054@qq.com</span>
          </a>
          <a
            href="https://github.com/1jabkk"
            target="_blank"
            rel="noreferrer"
            className="about-link-row"
          >
            <span className="about-link-label">GitHub</span>
            <span className="about-link-value">
              @1jabkk <span aria-hidden="true">↗</span>
            </span>
          </a>
          <a href="/guestbook" className="about-link-row">
            <span className="about-link-label">留言板</span>
            <span className="about-link-value">
              给我留句话 <span aria-hidden="true">→</span>
            </span>
          </a>
        </div>
      </section>

      {/* 坐标 */}
      <section className="about-card about-card--place">
        <div className="about-card-head">
          <div>
            <p className="about-card-eyebrow">Location</p>
            <h2 className="about-card-title">坐标</h2>
          </div>
        </div>

        <div className="about-place">
          <span className="about-place-pin" aria-hidden="true" />
          <div className="about-place-text">
            <strong>长沙</strong>
            <p>星城 · 湖南</p>
          </div>
        </div>
      </section>

      {/* 关于本站 */}
      <section className="about-card about-card--article about-card--site">
        <div className="about-card-head">
          <div>
            <p className="about-card-eyebrow">About this site</p>
            <h2 className="about-card-title">关于本站</h2>
          </div>
          <span className="about-pill about-pill--dashed">待补充</span>
        </div>

        <div className="about-placeholder">
          <svg
            className="about-placeholder-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
          <p>这篇小文章我会亲自来写，先在这里留个位置。</p>
        </div>
      </section>

      {/* 关于我 */}
      <section className="about-card about-card--article about-card--me">
        <div className="about-card-head">
          <div>
            <p className="about-card-eyebrow">About me</p>
            <h2 className="about-card-title">关于我</h2>
          </div>
          <span className="about-pill about-pill--dashed">待补充</span>
        </div>

        <div className="about-placeholder">
          <svg
            className="about-placeholder-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
          <p>这一篇也会由我来写，先在这里留个位置。</p>
        </div>
      </section>
    </div>
  );
}
