'use client';

import { useRef } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { useLang } from '@/components/LanguageProvider';

// 色盘 + 透明度/模糊度滑块（可复用：桌面侧栏卡片 + 移动端抽屉折叠下拉）
export function PersonalizeControls() {
  const { hue, sat, setHue, setSat, bgOpacity, bgBlur, setBgOpacity, setBgBlur } = useTheme();
  const { lang } = useLang();
  const wheelRef = useRef<HTMLDivElement>(null);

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
  const radius = sat / 2; // 照 ghhais：光标从中心到容器边缘（sat=100 时到边）
  const knobX = 50 + radius * Math.sin(angle);
  const knobY = 50 - radius * Math.cos(angle);
  // 光标颜色 = 当前选中色（HSV 明度 100 → HSL L = 50 + (100-sat)/2，中心白、边缘纯色）
  const knobColor = `hsl(${hue}, ${sat}%, ${50 + (100 - sat) / 2}%)`;

  return (
    <>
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
        <span className="hue-wheel-knob" style={{ left: `${knobX}%`, top: `${knobY}%`, backgroundColor: knobColor }} />
      </div>

      {/* 两个遮罩分别管：透明度 = 遮罩浓淡，模糊度 = 壁纸模糊 */}
      <div className="drawer-slider">
        <div className="drawer-slider-row">
          <span className="drawer-slider-label">{lang === 'zh' ? '透明度' : 'Opacity'}</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={bgOpacity}
            onChange={(e) => setBgOpacity(parseFloat(e.target.value))}
          />
          <span className="drawer-slider-val">{Math.round(bgOpacity * 100)}%</span>
        </div>
        <div className="drawer-slider-row">
          <span className="drawer-slider-label">{lang === 'zh' ? '模糊度' : 'Blur'}</span>
          <input
            type="range"
            min={0}
            max={30}
            step={1}
            value={bgBlur}
            onChange={(e) => setBgBlur(parseFloat(e.target.value))}
          />
          <span className="drawer-slider-val">{bgBlur}px</span>
        </div>
      </div>
    </>
  );
}

// 桌面侧栏卡片版
export default function PersonalizePanel() {
  const { lang } = useLang();
  return (
    <section className="side-card panel">
      <div className="side-card-title">{lang === 'zh' ? '个性化' : 'Personalize'}</div>
      <PersonalizeControls />
    </section>
  );
}
