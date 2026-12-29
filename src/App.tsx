import React, { useEffect, useState } from 'react';
import { Github } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  IconArrowRight,
  IconCopy,
  METRO_PALETTES,
  ThemeProvider,
  Tile,
  Toast,
  useMetroTheme,
} from './react';
import { DOC_ENTRIES } from './docs/catalog';
import { DocsShell } from './docs/DocsShell';

function IntroPage({
  onSelect,
  onToast,
}: {
  onSelect: (id: string) => void;
  onToast: (msg: string) => void;
}) {
  const { depth, setDepth, blur, setBlur, palette, setPalette, theme, toggleTheme } =
    useMetroTheme();

  const copyCli = (cmd: string) => {
    navigator.clipboard?.writeText(cmd).catch(() => {});
    onToast('CLI command copied.');
  };

  return (
    <div className="max-w-4xl space-y-12">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">Inter Variable</Badge>
          <Badge variant="neutral">Tailwind CSS v4</Badge>
          <Badge variant="neutral">Plain HTML &amp; React</Badge>
        </div>

        <h1 className="metro-display-xl text-[var(--ink)]">
          Build your library
          <br />
          <span className="metro-accent-text">the Metro way.</span>
        </h1>

        <p className="metro-lead max-w-2xl">
          Beautifully designed, copy-and-paste Metro components inspired by{' '}
          <strong className="text-[var(--ink)] font-medium">shadcn/ui</strong> and{' '}
          <strong className="text-[var(--ink)] font-medium">Unswitch</strong>. Supports Flat, Flat
          3D, frosted background blur, Light/Dark themes, and zero-dependency Plain HTML.
        </p>

        {/* Inline Live Material Controls */}
        <div className="metro-glass inline-flex flex-wrap items-center gap-2 p-2 rounded-[var(--r-page)]">
          <Button
            variant={depth === 'flat' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setDepth('flat')}
          >
            Flat
          </Button>
          <Button
            variant={depth === 'flat3d' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setDepth('flat3d')}
          >
            Flat 3D
          </Button>
          <Button
            variant={blur === 'on' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setBlur(blur === 'on' ? 'off' : 'on')}
          >
            Blur: {blur === 'on' ? 'On' : 'Off'}
          </Button>
          <Button variant="secondary" size="sm" onClick={toggleTheme}>
            {theme === 'light' ? 'Light' : 'Dark'}
          </Button>
          <div className="flex items-center gap-1 pl-1">
            {METRO_PALETTES.slice(0, 6).map((p) => (
              <button
                key={p.id}
                type="button"
                title={p.label}
                onClick={() => setPalette(p.id)}
                className={`w-5 h-5 rounded-[2px] border cursor-pointer transition-transform ${
                  palette === p.id ? 'border-[var(--ink)] scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: p.swatch }}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Button variant="primary" onClick={() => onSelect('button')}>
            Browse Components
            <IconArrowRight size={15} />
          </Button>
          <Button variant="secondary" onClick={() => onSelect('catchup-demo')}>
            Explore Catchup Block
          </Button>
          <a href="./html/starter.html" className="metro-btn metro-btn-ghost">
            Plain HTML Starter
          </a>
          <a
            href="https://github.com/faturnangin/metro-ui"
            target="_blank"
            rel="noreferrer"
            className="metro-btn metro-btn-ghost"
          >
            <Github size={15} />
            GitHub
          </a>
        </div>
      </div>

      {/* Quick CLI Card */}
      <div className="space-y-2.5">
        <h2 className="text-lg font-semibold text-[var(--ink)]">Copy-paste Registry CLI</h2>
        <div className="bg-[#0b1220] text-[#dbeafe] rounded-[var(--r-page)] border border-[#263450] px-4 py-3 flex items-center justify-between gap-3 font-mono text-xs sm:text-sm">
          <code>node scripts/add.mjs button card tile</code>
          <button
            type="button"
            onClick={() => copyCli('node scripts/add.mjs button card tile')}
            className="text-[#a9b6cf] hover:text-white bg-transparent border-0 cursor-pointer shrink-0"
            aria-label="Copy CLI command"
          >
            <IconCopy size={15} />
          </button>
        </div>
      </div>

      {/* Component Directory Grid */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-semibold text-[var(--ink)]">All Components &amp; Blocks</h2>
          <span className="text-xs text-[var(--ink-3)]">{DOC_ENTRIES.length} entries</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {DOC_ENTRIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className="metro-card metro-animate-tile p-4 text-left hover:border-[var(--accent)] transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {item.title}
                </span>
                <span className="text-[0.68rem] uppercase tracking-wider text-[var(--ink-3)]">
                  {item.category === 'Blocks' ? 'Block' : 'UI'}
                </span>
              </div>
              <p className="text-xs text-[var(--ink-2)] leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ThemingPage() {
  const { depth, setDepth, blur, setBlur, palette, setPalette, theme, setTheme } = useMetroTheme();
  return (
    <div className="max-w-4xl space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-medium text-[var(--ink-3)]">Getting Started / Theming</div>
        <h1 className="text-4xl font-light tracking-tight text-[var(--ink)]">Theming &amp; Tokens</h1>
        <p className="text-[1.02rem] text-[var(--ink-2)]">
          Control theme, depth, blur, and color palette globally using HTML data attributes. Works
          identically in both React and Plain HTML.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="p-5 space-y-3">
          <div className="metro-eyebrow">Theme</div>
          <div className="flex gap-2">
            <Button variant={theme === 'light' ? 'primary' : 'secondary'} size="sm" onClick={() => setTheme('light')}>Light</Button>
            <Button variant={theme === 'dark' ? 'primary' : 'secondary'} size="sm" onClick={() => setTheme('dark')}>Dark</Button>
          </div>
          <code className="block text-xs font-mono text-[var(--ink-3)]">data-theme=&quot;{theme}&quot;</code>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="metro-eyebrow">Depth Mode</div>
          <div className="flex gap-2">
            <Button variant={depth === 'flat' ? 'primary' : 'secondary'} size="sm" onClick={() => setDepth('flat')}>Flat</Button>
            <Button variant={depth === 'flat3d' ? 'primary' : 'secondary'} size="sm" onClick={() => setDepth('flat3d')}>Flat 3D</Button>
          </div>
          <code className="block text-xs font-mono text-[var(--ink-3)]">data-depth=&quot;{depth}&quot;</code>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="metro-eyebrow">Background Blur</div>
          <div className="flex gap-2">
            <Button variant={blur === 'on' ? 'primary' : 'secondary'} size="sm" onClick={() => setBlur('on')}>Blur On</Button>
            <Button variant={blur === 'off' ? 'primary' : 'secondary'} size="sm" onClick={() => setBlur('off')}>Solid</Button>
          </div>
          <code className="block text-xs font-mono text-[var(--ink-3)]">data-blur=&quot;{blur}&quot;</code>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="metro-eyebrow">Accent Palette (8)</div>
          <div className="flex flex-wrap gap-1.5">
            {METRO_PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                title={p.label}
                onClick={() => setPalette(p.id)}
                className={`w-7 h-7 rounded-[2px] border-2 cursor-pointer ${
                  palette === p.id ? 'border-[var(--ink)]' : 'border-transparent'
                }`}
                style={{ backgroundColor: p.swatch }}
              />
            ))}
          </div>
          <code className="block text-xs font-mono text-[var(--ink-3)]">data-palette=&quot;{palette}&quot;</code>
        </Card>
      </div>

      <div className="relative overflow-hidden rounded-[var(--r-page)] border border-[var(--line)] p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-[18%] w-64 h-64 rounded-full opacity-35 blur-3xl"
          style={{ backgroundColor: 'var(--accent)' }}
        />
        <div className="relative z-10 grid sm:grid-cols-2 gap-4">
          <Tile variant="accent" className="min-h-[140px] p-5">
            <span className="text-xs text-white/80">Accent Tile</span>
            <span className="text-xl font-light">Inter Variable 200–700</span>
          </Tile>
          <Tile variant="glass" className="min-h-[140px] p-5">
            <span className="text-xs text-[var(--ink-3)]">Frosted Glass Tile</span>
            <span className="text-xl font-light">Backdrop Blur 14px</span>
          </Tile>
        </div>
      </div>
    </div>
  );
}

function LibraryApp() {
  const [activeId, setActiveId] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && (hash === 'introduction' || hash === 'theming' || DOC_ENTRIES.some((e) => e.id === hash))) {
      return hash;
    }
    return 'introduction';
  });
  const [toast, setToast] = useState<string | null>(null);

  const selectPage = (id: string) => {
    setActiveId(id);
    window.history.replaceState(null, '', `#${id}`);
  };

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && (hash === 'introduction' || hash === 'theming' || DOC_ENTRIES.some((e) => e.id === hash))) {
        setActiveId(hash);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout((window as unknown as { __metroToast?: number }).__metroToast);
    (window as unknown as { __metroToast?: number }).__metroToast = window.setTimeout(
      () => setToast(null),
      2600
    );
  };

  return (
    <>
      <DocsShell
        activeId={activeId}
        onSelect={selectPage}
        onToast={showToast}
        introContent={
          activeId === 'theming' ? (
            <ThemingPage />
          ) : (
            <IntroPage onSelect={selectPage} onToast={showToast} />
          )
        }
      />
      <Toast message={toast} />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" defaultDepth="flat3d" defaultBlur="on" defaultPalette="blue">
      <LibraryApp />
    </ThemeProvider>
  );
}
