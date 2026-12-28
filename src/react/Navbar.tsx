import React, { useEffect, useRef, useState } from 'react';
import { METRO_PALETTES, useMetroTheme } from './ThemeProvider';
import { IconMenu, IconMoon, IconSun, IconX } from './Icons';
import { LogoMark } from './Icons';
import { Button } from './Button';

export interface NavLink {
  label: string;
  href: string;
}

export const Navbar: React.FC<{
  brand?: string;
  links: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
}> = ({ brand = 'Metro UI', links, ctaLabel = 'Plain HTML', ctaHref = '/html/template.html' }) => {
  const { theme, toggleTheme, depth, setDepth, blur, setBlur, palette, setPalette } =
    useMetroTheme();
  const [scrolled, setScrolled] = useState(false);
  const [styleOpen, setStyleOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setStyleOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <header className="metro-nav" data-scrolled={scrolled}>
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[1.08rem] font-semibold tracking-tight text-[var(--ink)] no-underline"
        >
          <LogoMark size={24} />
          <span>{brand}</span>
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.90625rem] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors no-underline"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Theme, Flat / Flat 3D, Blur & Palette Popover */}
            <div className="relative" ref={popoverRef}>
              <button
                type="button"
                className="metro-btn-icon"
                onClick={() => setStyleOpen((o) => !o)}
                aria-label="Customize theme, depth and blur"
                title="Theme, Flat 3D & Blur"
              >
                <span
                  className="w-4 h-4 rounded-[2px] border border-white/40 shadow-sm"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </button>

              {styleOpen && (
                <div className="metro-float absolute right-0 mt-2 w-72 p-4 z-60">
                  <div className="mb-3.5">
                    <div className="metro-eyebrow mb-2">Surface Depth</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['flat', 'flat3d'] as const).map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDepth(d)}
                          className={`px-3 py-2 text-xs font-semibold rounded-[var(--r-page)] border cursor-pointer transition-colors ${
                            depth === d
                              ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                              : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--line)] hover:border-[var(--line-strong)]'
                          }`}
                        >
                          {d === 'flat' ? 'Flat' : 'Flat 3D'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-3.5">
                    <div className="metro-eyebrow mb-2">Background Blur</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['on', 'off'] as const).map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBlur(b)}
                          className={`px-3 py-2 text-xs font-semibold rounded-[var(--r-page)] border cursor-pointer transition-colors ${
                            blur === b
                              ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                              : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--line)] hover:border-[var(--line-strong)]'
                          }`}
                        >
                          {b === 'on' ? 'Blur On' : 'Solid'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="metro-eyebrow mb-2">Accent Palette</div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {METRO_PALETTES.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPalette(p.id)}
                          title={p.label}
                          className={`h-8 rounded-[var(--r-xs)] cursor-pointer border-2 transition-transform hover:scale-105 ${
                            palette === p.id ? 'border-[var(--ink)] scale-105' : 'border-transparent'
                          }`}
                          style={{ backgroundColor: p.swatch }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Button
              variant="icon"
              onClick={toggleTheme}
              aria-label="Toggle light and dark mode"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? <IconMoon size={18} /> : <IconSun size={18} />}
            </Button>

            <a href={ctaHref} className="metro-btn metro-btn-primary !py-2 !px-3.5 text-sm hidden sm:inline-flex">
              {ctaLabel}
            </a>

            <div className="lg:hidden">
              <Button
                variant="icon"
                onClick={() => setDrawerOpen((d) => !d)}
                aria-label="Toggle navigation menu"
              >
                {drawerOpen ? <IconX size={20} /> : <IconMenu size={20} />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide-down mobile drawer */}
      {drawerOpen && (
        <div className="lg:hidden metro-glass border-t border-[var(--line)] px-5 py-4 flex flex-col gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setDrawerOpen(false)}
              className="py-2 text-base font-medium text-[var(--ink)] no-underline border-b border-[var(--line)] last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a
            href={ctaHref}
            className="metro-btn metro-btn-primary mt-2 justify-center"
            onClick={() => setDrawerOpen(false)}
          >
            {ctaLabel}
          </a>
        </div>
      )}
    </header>
  );
};
