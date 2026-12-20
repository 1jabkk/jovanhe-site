'use client';

import { useRef } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { useLang } from '@/components/LanguageProvider';

export default function PersonalizePanel() {
  const { mode, hue, sat, toggleMode, setHue, setSat, bgOpacity, bgBlur, setBgOpacity, setBgBlur } = useTheme();
  const { lang } = useLang();
  const wheelRef = useRef<HTMLDivElement>(null);
  const isLight = mode === 'light';

  // 从指针位置取「色相 + 饱和度」：角度 = 色相，到圆心的距离 = 饱和度（中心灰 → 边缘纯色）。
  // 明度由明暗模式决定，不在此处取。
  function pickFromEvent(e: React.PointerEvent<HTMLDivElement>) {
    const el = wheelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const dx = x - 0.5;
    const dy = 0.5 - y;
    const dist = Math.hypot(dx, dy);
    if (dist > 0.5) return; // 超出色盘，忽略
    const h = (Math.atan2(dx, dy) * 180) / Math.PI;
    setHue(((h % 360) + 360) % 360);
    setSat(dist * 2 * 100); // dist 0~0.5 → sat 0~100
  }

  const angle = (hue * Math.PI) / 180;
  const radius = (sat / 100) * 42; // 半径占色盘的 42%
  const knobX = 50 + radius * Math.sin(angle);
  const knobY = 50 - radius * Math.cos(angle);

  return (
    <section className="side-card panel">
      <div className="side-card-title">{lang === 'zh' ? '个性化' : 'Personalize'}</div>
      <div className="drawer-theme">
        <div className="drawer-theme-row">
          <span className="drawer-theme-label">{lang === 'zh' ? '主题' : 'Theme'}</span>
          <button type="button" className="drawer-theme-mode" onClick={toggleMode}>
            {isLight ? (lang === 'zh' ? '浅色' : 'Light') : (lang === 'zh' ? '深色' : 'Dark')}
          </button>
        </div>
        <div
          ref={wheelRef}
          className="hue-wheel"
          role="slider"
          aria-label={lang === 'zh' ? '主题颜色（色相 + 饱和度）' : 'Theme color (hue + saturation)'}
          aria-valuenow={Math.round(hue)}
          aria-valuemin={0}
          aria-valuemax={359}
          aria-valuetext={`${Math.round(hue)}° / ${Math.round(sat)}%`}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            pickFromEvent(e);
          }}
          onPointerMove={(e) => {
            if (e.buttons & 1) pickFromEvent(e);
          }}
        >
          <span
            className="hue-wheel-knob"
            style={{
              left: `${knobX}%`,
              top: `${knobY}%`,
              backgroundColor: `hsl(${hue} ${sat}% ${isLight ? '62%' : '78%'})`,
            }}
          />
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
    </section>
  );
}
