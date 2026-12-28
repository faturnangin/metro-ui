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
  const [theme, setTheme] = useState<MetroTheme>(defaultTheme);
  const [depth, setDepth] = useState<MetroDepth>(defaultDepth);
  const [blur, setBlur] = useState<MetroBlur>(defaultBlur);
  const [palette, setPalette] = useState<MetroPalette>(defaultPalette);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-depth', depth);
    root.setAttribute('data-blur', blur);
    root.setAttribute('data-palette', palette);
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
