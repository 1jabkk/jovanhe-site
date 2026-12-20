'use client';

import { useEffect } from 'react';

/**
 * 全局「鼠标跟随细边框」：给带 `data-spotlight` 的卡片，
 * 在 mousemove 时把鼠标相对位置写入 CSS 变量 --mx / --my，
 * 卡片 ::before 的 radial-gradient 边框会跟随鼠标高亮（accent 主题色）。
 * 参考 linear.dev 的 spotlight border 方案，零依赖自实现。
 */
export default function CardSpotlight() {
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('[data-spotlight]') as HTMLElement | null;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    document.addEventListener('mousemove', onMove);
    return () => document.removeEventListener('mousemove', onMove);
  }, []);
  return null;
}
