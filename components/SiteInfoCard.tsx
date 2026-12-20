'use client';

import { useState } from 'react';
import { siteInfo } from '@/lib/friends';

export default function SiteInfoCard() {
  const [copied, setCopied] = useState(false);

  const avatarUrl = siteInfo.avatar.startsWith('http')
    ? siteInfo.avatar
    : `${siteInfo.url.replace(/\/$/, '')}${siteInfo.avatar}`;

  const copyText = [
    `名称：${siteInfo.name}`,
    `网址：${siteInfo.url}`,
    `头像：${avatarUrl}`,
    `简介：${siteInfo.description}`,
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
        {copied ? '已复制 ✓' : '复制信息'}
      </button>
    </section>
  );
}
