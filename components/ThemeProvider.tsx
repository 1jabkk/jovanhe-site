'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { computeVars } from '@/lib/theme';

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

// 主题主色公式已抽到 lib/theme.ts 的 computeVars（单一来源），
// 见该文件；layout.tsx 的防闪烁内联脚本也用同一份源码生成。
function applyTheme(mode: Mode, hue: number, sat: number) {
  const vars = computeVars(hue, sat, mode);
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
