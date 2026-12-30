'use client';

import { useState } from 'react';
import { useLang } from '@/components/LanguageProvider';

export default function CopyArticleLink() {
  const { lang } = useLang();
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="article-share">
      <span className="muted">
        {lang === 'zh'
          ? '如果这篇文章对你有帮助，欢迎分享给朋友。'
          : 'If this post helped you, feel free to share it.'}
      </span>
      <button className="btn btn-ghost btn-sm" type="button" onClick={onCopy}>
        {copied
          ? lang === 'zh'
            ? '已复制 ✓'
            : 'Copied ✓'
          : lang === 'zh'
            ? '复制文章链接'
            : 'Copy link'}
      </button>
    </div>
  );
}
