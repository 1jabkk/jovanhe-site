'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export type Accent =
  | 'violet'
  | 'teal'
  | 'pink'
  | 'orange'
  | 'purple'
  | 'sky'
  | 'red'
  | 'yellow';

export type Theme = `dark-${Accent}` | `light-${Accent}`;

export interface AccentDot {
  id: Accent;
  color: string;
  name: { zh: string; en: string };
}

// 一圈预设色点（点选换主色），顺序即圆形色板的排列顺序
export const ACCENT_DOTS: AccentDot[] = [
  { id: 'violet', color: '#8f9dff', name: { zh: '蓝紫', en: 'Violet' } },
  { id: 'teal', color: '#5eead4', name: { zh: '青绿', en: 'Teal' } },
  { id: 'pink', color: '#ff8fc8', name: { zh: '粉', en: 'Pink' } },
  { id: 'orange', color: '#ffb86b', name: { zh: '橙', en: 'Orange' } },
  { id: 'purple', color: '#c084fc', name: { zh: '紫', en: 'Purple' } },
  { id: 'sky', color: '#38bdf8', name: { zh: '天蓝', en: 'Sky' } },
  { id: 'red', color: '#f87171', name: { zh: '红', en: 'Red' } },
  { id: 'yellow', color: '#fbbf24', name: { zh: '黄', en: 'Yellow' } },
];

export const ACCENTS = ACCENT_DOTS.map((d) => d.id);

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleMode: () => void;
  setAccent: (a: Accent) => void;
  bgOpacity: number;
  bgBlur: number;
  setBgOpacity: (v: number) => void;
  setBgBlur: (v: number) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const DEFAULT_THEME: Theme = 'dark-violet';

function isTheme(v: string | null | undefined): v is Theme {
  return !!v && /^(dark|light)-(violet|teal|pink|orange|purple|sky|red|yellow)$/.test(v);
}

function clampNum(v: string | null, min: number, max: number, fallback: number) {
  const n = v === null ? NaN : Number(v);
  if (Number.isNaN(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme 必须在 ThemeProvider 内使用');
  return ctx;
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);
  const [bgOpacity, setBgOpacityState] = useState(1);
  const [bgBlur, setBgBlurState] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (isTheme(saved)) setThemeState(saved);
    setBgOpacityState(clampNum(localStorage.getItem('bg-opacity'), 0, 1, 1));
    setBgBlurState(clampNum(localStorage.getItem('bg-blur'), 0, 30, 0));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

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

  const setTheme = (t: Theme) => setThemeState(t);

  const toggleMode = () =>
    setThemeState((prev) => {
      const accent = prev.split('-')[1] as Accent;
      const mode = prev.startsWith('light') ? 'dark' : 'light';
      return `${mode}-${accent}` as Theme;
    });

  const setAccent = (a: Accent) =>
    setThemeState((prev) => {
      const mode = prev.startsWith('light') ? 'light' : 'dark';
      return `${mode}-${a}` as Theme;
    });

  const setBgOpacity = (v: number) => setBgOpacityState(Math.min(1, Math.max(0, v)));
  const setBgBlur = (v: number) => setBgBlurState(Math.min(30, Math.max(0, v)));

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, toggleMode, setAccent, bgOpacity, bgBlur, setBgOpacity, setBgBlur }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
