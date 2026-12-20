'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export type Mode = 'dark' | 'light';

interface ThemeContextValue {
  mode: Mode;
  hue: number;
  toggleMode: () => void;
  setHue: (h: number) => void;
  bgOpacity: number;
  bgBlur: number;
  setBgOpacity: (v: number) => void;
  setBgBlur: (v: number) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const DEFAULT_MODE: Mode = 'dark';
const DEFAULT_HUE = 232; // 蓝紫（与旧默认 dark-violet 一致）

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function clampNum(v: string | null, min: number, max: number, fallback: number) {
  const n = v === null ? NaN : Number(v);
  if (Number.isNaN(n)) return fallback;
  return clamp(n, min, max);
}

// 色相 + 明暗 → 主题主色（--glow/--glow-purple 等在 CSS 里用 color-mix 引用 --accent/--accent-2，自动跟随）
// 饱和度/明度用预设（只让用户挑「色相」），避免选到太灰/太暗的颜色。
export function themeVars(hue: number, mode: Mode): Record<string, string> {
  const h = ((hue % 360) + 360) % 360;
  const h2 = (h + 40) % 360;
  if (mode === 'light') {
    return {
      '--accent': `hsl(${h} 100% 62%)`,
      '--accent-2': `hsl(${h2} 85% 50%)`,
      '--grad': `linear-gradient(135deg, hsl(${h} 100% 58%), hsl(${h2} 85% 46%))`,
      '--grad-soft': `linear-gradient(135deg, hsl(${h} 100% 58% / 0.9), hsl(${h2} 85% 46% / 0.9))`,
      '--pink': `hsl(${(h + 30) % 360} 90% 58%)`,
    };
  }
  return {
    '--accent': `hsl(${h} 100% 78%)`,
    '--accent-2': `hsl(${h2} 100% 84%)`,
    '--grad': `linear-gradient(135deg, hsl(${h} 100% 72%), hsl(${h2} 100% 73%))`,
    '--grad-soft': `linear-gradient(135deg, hsl(${h} 100% 72% / 0.9), hsl(${h2} 100% 73% / 0.9))`,
    '--pink': `hsl(${(h + 30) % 360} 95% 80%)`,
  };
}

function applyTheme(mode: Mode, hue: number) {
  const vars = themeVars(hue, mode);
  for (const [k, v] of Object.entries(vars)) {
    document.documentElement.style.setProperty(k, v);
  }
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme 必须在 ThemeProvider 内使用');
  return ctx;
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [mode, setModeState] = useState<Mode>(DEFAULT_MODE);
  const [hue, setHueState] = useState(DEFAULT_HUE);
  const [bgOpacity, setBgOpacityState] = useState(1);
  const [bgBlur, setBgBlurState] = useState(0);

  useEffect(() => {
    setModeState(localStorage.getItem('theme') === 'light' ? 'light' : 'dark');
    setHueState(Math.round(clampNum(localStorage.getItem('hue'), 0, 360, DEFAULT_HUE)));
    setBgOpacityState(clampNum(localStorage.getItem('bg-opacity'), 0, 1, 1));
    setBgBlurState(clampNum(localStorage.getItem('bg-blur'), 0, 30, 0));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    localStorage.setItem('theme', mode);
  }, [mode]);

  useEffect(() => {
    applyTheme(mode, hue);
    localStorage.setItem('hue', String(hue));
  }, [mode, hue]);

  useEffect(() => {
    document.documentElement.style.setProperty('--bg-opacity', String(bgOpacity));
    document.documentElement.style.setProperty('--bg-blur', `${bgBlur}px`);
    localStorage.setItem('bg-opacity', String(bgOpacity));
    localStorage.setItem('bg-blur', String(bgBlur));
  }, [bgOpacity, bgBlur]);

  // 首页（landing）背景固定，不随背景透明/模糊滑块变
  useEffect(() => {
    document.documentElement.setAttribute('data-page', pathname === '/' ? 'home' : 'content');
  }, [pathname]);

  const toggleMode = () => setModeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const setHue = (h: number) => setHueState(Math.round(clamp(h, 0, 359)));
  const setBgOpacity = (v: number) => setBgOpacityState(clamp(v, 0, 1));
  const setBgBlur = (v: number) => setBgBlurState(clamp(v, 0, 30));

  return (
    <ThemeContext.Provider
      value={{ mode, hue, toggleMode, setHue, bgOpacity, bgBlur, setBgOpacity, setBgBlur }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
