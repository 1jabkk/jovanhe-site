'use client';

import { useState } from 'react';
import { siteInfo } from '@/lib/friends';
import { useLang } from '@/components/LanguageProvider';

export default function SiteInfoCard() {
  const { lang } = useLang();
  const [copied, setCopied] = useState(false);

  const avatarUrl = siteInfo.avatar.startsWith('http')
    ? siteInfo.avatar
    : `${siteInfo.url.replace(/\/$/, '')}${siteInfo.avatar}`;

  const copyText = [
    `${lang === 'zh' ? '名称' : 'Name'}：${siteInfo.name}`,
    `${lang === 'zh' ? '网址' : 'URL'}：${siteInfo.url}`,
    `${lang === 'zh' ? '头像' : 'Avatar'}：${avatarUrl}`,
    `${lang === 'zh' ? '简介' : 'Description'}：${siteInfo.description}`,
  ].join('\n');

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      const el = document.getElementById('site-info-copy');
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
    }
  };

  return (
    <section className="panel site-info-card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="site-info-avatar" src={siteInfo.avatar} alt={siteInfo.name} />
      <div className="site-info-body" id="site-info-copy">
        <h2 className="site-info-name">{siteInfo.name}</h2>
        <p className="site-info-url">{siteInfo.url}</p>
        <p className="site-info-desc">{siteInfo.description}</p>
      </div>
      <button type="button" className="btn btn-ghost btn-sm site-info-copy" onClick={onCopy}>
        {copied
          ? lang === 'zh'
            ? '已复制 ✓'
            : 'Copied ✓'
          : lang === 'zh'
            ? '复制信息'
            : 'Copy info'}
      </button>
    </section>
  );
}
