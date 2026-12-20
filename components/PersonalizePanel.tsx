'use client';

import { useRef } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { useLang } from '@/components/LanguageProvider';

export default function PersonalizePanel() {
  const { mode, hue, toggleMode, setHue, bgOpacity, bgBlur, setBgOpacity, setBgBlur } = useTheme();
  const { lang } = useLang();
  const wheelRef = useRef<HTMLDivElement>(null);
  const isLight = mode === 'light';

  // 从指针位置取色相（角度 = 色相），只取色相、不取饱和度/明度（沿用主题预设）
  function pickFromEvent(e: React.PointerEvent<HTMLDivElement>) {
    const el = wheelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const dx = x - 0.5;
    const dy = 0.5 - y;
    if (Math.hypot(dx, dy) < 0.12) return; // 中心死区，忽略
    const h = (Math.atan2(dx, dy) * 180) / Math.PI;
    setHue(((h % 360) + 360) % 360);
  }

  const angle = (hue * Math.PI) / 180;
  const knobX = 50 + 42 * Math.sin(angle);
  const knobY = 50 - 42 * Math.cos(angle);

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
          aria-label={lang === 'zh' ? '主题色相' : 'Theme hue'}
          aria-valuenow={Math.round(hue)}
          aria-valuemin={0}
          aria-valuemax={359}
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
              backgroundColor: `hsl(${hue} 100% ${isLight ? '62%' : '78%'})`,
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
