import React, { createContext, useContext, useEffect, useState } from 'react';

export type MetroTheme = 'light' | 'dark';
export type MetroDepth = 'flat' | 'flat3d';
export type MetroBlur = 'on' | 'off';
export type MetroPalette =
  | 'blue'
  | 'teal'
  | 'green'
  | 'amber'
  | 'rose'
  | 'plum'
  | 'violet'
  | 'graphite';

export const METRO_PALETTES: { id: MetroPalette; label: string; swatch: string }[] = [
  { id: 'blue', label: 'Blue', swatch: '#185ccc' },
  { id: 'teal', label: 'Teal', swatch: '#0f766e' },
  { id: 'green', label: 'Green', swatch: '#15803d' },
  { id: 'amber', label: 'Amber', swatch: '#b45309' },
  { id: 'rose', label: 'Rose', swatch: '#be123c' },
  { id: 'plum', label: 'Plum', swatch: '#86198f' },
  { id: 'violet', label: 'Violet', swatch: '#5b21b6' },
  { id: 'graphite', label: 'Graphite', swatch: '#334155' },
];

interface MetroThemeContextValue {
  theme: MetroTheme;
  depth: MetroDepth;
  blur: MetroBlur;
  palette: MetroPalette;
  setTheme: (t: MetroTheme) => void;
  toggleTheme: () => void;
  setDepth: (d: MetroDepth) => void;
  setBlur: (b: MetroBlur) => void;
  setPalette: (p: MetroPalette) => void;
}

const MetroThemeContext = createContext<MetroThemeContextValue | null>(null);

const STORAGE_KEYS = {
  theme: 'metro-ui-theme',
  depth: 'metro-ui-depth',
  blur: 'metro-ui-blur',
  palette: 'metro-ui-palette',
} as const;

function readStorage<T extends string>(key: string, fallback: T, allowed: readonly T[]): T {
  try {
    const val = window.localStorage.getItem(key) as T | null;
    if (val && allowed.includes(val)) return val;
  } catch {
    // ignore storage errors
  }
  return fallback;
}

export const ThemeProvider: React.FC<{
  children: React.ReactNode;
  defaultTheme?: MetroTheme;
  defaultDepth?: MetroDepth;
  defaultBlur?: MetroBlur;
  defaultPalette?: MetroPalette;
}> = ({
  children,
  defaultTheme = 'light',
  defaultDepth = 'flat3d',
  defaultBlur = 'on',
  defaultPalette = 'blue',
}) => {
  const [theme, setTheme] = useState<MetroTheme>(() =>
    readStorage(STORAGE_KEYS.theme, defaultTheme, ['light', 'dark'])
  );
  const [depth, setDepth] = useState<MetroDepth>(() =>
    readStorage(STORAGE_KEYS.depth, defaultDepth, ['flat', 'flat3d'])
  );
  const [blur, setBlur] = useState<MetroBlur>(() =>
    readStorage(STORAGE_KEYS.blur, defaultBlur, ['on', 'off'])
  );
  const [palette, setPalette] = useState<MetroPalette>(() =>
    readStorage(
      STORAGE_KEYS.palette,
      defaultPalette,
      METRO_PALETTES.map((p) => p.id)
    )
  );

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-depth', depth);
    root.setAttribute('data-blur', blur);
    root.setAttribute('data-palette', palette);
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
      window.localStorage.setItem(STORAGE_KEYS.depth, depth);
      window.localStorage.setItem(STORAGE_KEYS.blur, blur);
      window.localStorage.setItem(STORAGE_KEYS.palette, palette);
    } catch {
      // ignore storage errors
    }
  }, [theme, depth, blur, palette]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <MetroThemeContext.Provider
      value={{
        theme,
        depth,
        blur,
        palette,
        setTheme,
        toggleTheme,
        setDepth,
        setBlur,
        setPalette,
      }}
    >
      {children}
    </MetroThemeContext.Provider>
  );
};

export function useMetroTheme() {
  const ctx = useContext(MetroThemeContext);
  if (!ctx) {
    throw new Error('useMetroTheme must be used inside <ThemeProvider>.');
  }
  return ctx;
}
