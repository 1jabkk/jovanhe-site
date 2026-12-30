'use client';

import { useEffect, useState } from 'react';
import type { SiteStats } from '@/lib/notion';
import { getRunningDays, SITE_START } from '@/lib/site';
import { useLang } from '@/components/LanguageProvider';

interface AboutCardsProps {
  stats: SiteStats | null;
  momentCount: number;
}

function formatNumber(value: number): string {
  return value.toLocaleString('zh-CN');
}

export default function AboutCards({ stats, momentCount }: AboutCardsProps) {
  const { lang } = useLang();
  const t = (zh: string, en: string) => (lang === 'zh' ? zh : en);
  const [runningDays, setRunningDays] = useState<number | null>(null);

  useEffect(() => {
    setRunningDays(getRunningDays());
  }, []);

  return (
    <div className="about-bento">
      <div className="about-top">
        {/* 档案：像旧站 profile-panel（居中头像 + 姓名 + 座右铭 + 分隔线） */}
        <section className="about-card about-card--profile">
          <div className="about-profile">
            <div className="about-profile-avatar">
              <img src="/images/avatar.jpg" alt="Jovan He" />
            </div>
            <p className="about-profile-name">Jovan He</p>
            <p className="about-profile-quote">
              {t('保持创造，无限进步', 'Keep creating, endless progress')}
            </p>
            <div className="about-line" aria-hidden="true" />
          </div>
        </section>

        {/* 简介 + 运行统计：像旧站 bio-panel */}
        <section className="about-card about-card--bio">
          <h2 className="about-bio-heading">
            {t('你好，我是 Jovan He', "Hi, I'm Jovan He")}
          </h2>

          <div className="about-bio">
            <p>
              {t(
                '你好，我是 Jovan He。这里是我的个人网站，用来记录文章、生活片段和正在做的事情。',
                "Hi, I'm Jovan He. This is my personal site for articles, life moments, and the things I'm working on.",
              )}
            </p>
            <p>
              {t(
                '如果你对这里的内容感兴趣，欢迎在留言板留下你的想法，或者通过页脚的联系方式找到我。',
                'If anything here interests you, leave a note on the guestbook or find me through the footer.',
              )}
            </p>
          </div>

          <div className="about-stats">
            <div className="about-stat">
              <strong>{stats ? formatNumber(stats.postCount) : '—'}</strong>
              <span>{t('文章', 'Posts')}</span>
            </div>
            <div className="about-stat">
              <strong>{formatNumber(momentCount)}</strong>
              <span>{t('动态', 'Moments')}</span>
            </div>
            <div className="about-stat">
              <strong>{runningDays ?? '—'}</strong>
              <span>{t('运行天数', 'Days running')}</span>
            </div>
          </div>

          <p className="about-card-note">
            {t('数据来自 Notion，随网站重建更新。', 'Data from Notion, refreshed on every build.')}
          </p>
        </section>
      </div>

      {/* 关于我（占位，后续更新） */}
      <section className="about-card about-card--articles">
        <div className="about-card-head">
          <h2 className="about-card-title">{t('关于我', 'About me')}</h2>
        </div>
        <p className="about-card-note">{t('内容更新中…', 'Coming soon…')}</p>
      </section>

      {/* 本站信息 */}
      <section className="about-card about-card--info">
        <div className="about-card-head">
          <h2 className="about-card-title">{t('这个网站', 'About this site')}</h2>
        </div>

        <dl className="about-info">
          <div>
            <dt>{t('建站时间', 'Established')}</dt>
            <dd>{SITE_START}</dd>
          </div>
          <div>
            <dt>{t('内容来源', 'Content source')}</dt>
            <dd>Notion</dd>
          </div>
          <div>
            <dt>{t('部署托管', 'Hosting')}</dt>
            <dd>Cloudflare Pages</dd>
          </div>
          <div>
            <dt>{t('源码', 'Source')}</dt>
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
    </div>
  );
}
