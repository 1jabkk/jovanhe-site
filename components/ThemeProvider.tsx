'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export type Mode = 'dark' | 'light';

interface ThemeContextValue {
  mode: Mode;
  hue: number;
  sat: number;
  toggleMode: () => void;
  setHue: (h: number) => void;
  setSat: (s: number) => void;
  bgOpacity: number;
  bgBlur: number;
  setBgOpacity: (v: number) => void;
  setBgBlur: (v: number) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const DEFAULT_MODE: Mode = 'dark';
const DEFAULT_HUE = 232; // 蓝紫（与旧默认 dark-violet 一致）
const DEFAULT_SAT = 100;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function clampNum(v: string | null, min: number, max: number, fallback: number) {
  const n = v === null ? NaN : Number(v);
  if (Number.isNaN(n)) return fallback;
  return clamp(n, min, max);
}

// 色相 + 饱和度 + 明暗 → 主题主色。
// 明度由明暗模式决定（深色用亮色、浅色用暗色），用户只挑「色相」和「饱和度」，
// 这样既能在色盘任意区域自由选色，又不会把主色调到跟背景糊成一团。
export function themeVars(hue: number, sat: number, mode: Mode): Record<string, string> {
  const h = ((hue % 360) + 360) % 360;
  const h2 = (h + 40) % 360;
  const s = clamp(sat, 0, 100);
  if (mode === 'light') {
    return {
      '--accent': `hsl(${h} ${s}% 62%)`,
      '--accent-2': `hsl(${h2} ${s}% 50%)`,
      '--grad': `linear-gradient(135deg, hsl(${h} ${s}% 58%), hsl(${h2} ${s}% 46%))`,
      '--grad-soft': `linear-gradient(135deg, hsl(${h} ${s}% 58% / 0.9), hsl(${h2} ${s}% 46% / 0.9))`,
      '--pink': `hsl(${(h + 30) % 360} ${s}% 58%)`,
    };
  }
  return {
    '--accent': `hsl(${h} ${s}% 78%)`,
    '--accent-2': `hsl(${h2} ${s}% 84%)`,
    '--grad': `linear-gradient(135deg, hsl(${h} ${s}% 72%), hsl(${h2} ${s}% 73%))`,
    '--grad-soft': `linear-gradient(135deg, hsl(${h} ${s}% 72% / 0.9), hsl(${h2} ${s}% 73% / 0.9))`,
    '--pink': `hsl(${(h + 30) % 360} ${s}% 80%)`,
  };
}

function applyTheme(mode: Mode, hue: number, sat: number) {
  const vars = themeVars(hue, sat, mode);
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
  const [sat, setSatState] = useState(DEFAULT_SAT);
  const [bgOpacity, setBgOpacityState] = useState(1);
  const [bgBlur, setBgBlurState] = useState(0);

  useEffect(() => {
    setModeState(localStorage.getItem('theme') === 'light' ? 'light' : 'dark');
    setHueState(Math.round(clampNum(localStorage.getItem('hue'), 0, 360, DEFAULT_HUE)));
    setSatState(Math.round(clampNum(localStorage.getItem('sat'), 0, 100, DEFAULT_SAT)));
    setBgOpacityState(clampNum(localStorage.getItem('bg-opacity'), 0, 1, 1));
    setBgBlurState(clampNum(localStorage.getItem('bg-blur'), 0, 30, 0));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    localStorage.setItem('theme', mode);
  }, [mode]);

  useEffect(() => {
    applyTheme(mode, hue, sat);
    localStorage.setItem('hue', String(hue));
    localStorage.setItem('sat', String(sat));
  }, [mode, hue, sat]);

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
  const setSat = (s: number) => setSatState(Math.round(clamp(s, 0, 100)));
  const setBgOpacity = (v: number) => setBgOpacityState(clamp(v, 0, 1));
  const setBgBlur = (v: number) => setBgBlurState(clamp(v, 0, 30));

  return (
    <ThemeContext.Provider
      value={{ mode, hue, sat, toggleMode, setHue, setSat, bgOpacity, bgBlur, setBgOpacity, setBgBlur }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
