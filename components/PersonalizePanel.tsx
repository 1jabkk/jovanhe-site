'use client';

import { useTheme, ACCENT_DOTS } from '@/components/ThemeProvider';
import { useLang } from '@/components/LanguageProvider';

export default function PersonalizePanel() {
  const { theme, toggleMode, setAccent, bgOpacity, bgBlur, setBgOpacity, setBgBlur } = useTheme();
  const { lang } = useLang();
  const isLight = theme.startsWith('light');

  return (
    <section className="side-card panel">
      <div className="side-card-title">
        {lang === 'zh' ? '个性化' : 'Personalize'}
      </div>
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
    </section>
  );
}
