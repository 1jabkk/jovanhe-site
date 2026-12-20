'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Theme =
  | 'dark-violet'
  | 'dark-teal'
  | 'dark-pink'
  | 'dark-orange'
  | 'light-violet'
  | 'light-teal'
  | 'light-pink'
  | 'light-orange';

export const ACCENTS = ['violet', 'teal', 'pink', 'orange'] as const;
export type Accent = (typeof ACCENTS)[number];

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleMode: () => void;
  setAccent: (a: Accent) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const DEFAULT_THEME: Theme = 'dark-violet';

function isTheme(v: string | null | undefined): v is Theme {
  return !!v && /^(dark|light)-(violet|teal|pink|orange)$/.test(v);
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme 必须在 ThemeProvider 内使用');
  return ctx;
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (isTheme(saved)) setThemeState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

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

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleMode, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}
