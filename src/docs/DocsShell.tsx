import React, { useEffect, useRef, useState } from 'react';
import { Github } from 'lucide-react';
import {
  Button,
  Card,
  IconCheck,
  IconCopy,
  IconGrid,
  IconMenu,
  IconMoon,
  IconSearch,
  IconSettings,
  IconSidebar,
  IconSun,
  IconX,
  Kbd,
  LogoMark,
  METRO_PALETTES,
  Modal,
  Tabs,
  useMetroTheme,
} from '../react';
import { DOC_ENTRIES, DocEntry } from './catalog';

export const DocsShell: React.FC<{
  activeId: string;
  onSelect: (id: string) => void;
  onToast: (msg: string) => void;
  introContent?: React.ReactNode;
}> = ({ activeId, onSelect, onToast, introContent }) => {
  const { theme, toggleTheme, depth, setDepth, blur, setBlur, palette, setPalette } =
    useMetroTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebar, setDesktopSidebar] = useState(true);
  const [componentsExpanded, setComponentsExpanded] = useState(true);
  const [blocksExpanded, setBlocksExpanded] = useState(true);
  const [styleOpen, setStyleOpen] = useState(false);
  const [crumbOpen, setCrumbOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [codeLang, setCodeLang] = useState<'react' | 'html' | 'cli'>('react');
  const [copied, setCopied] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const crumbRef = useRef<HTMLDivElement>(null);

  const isIntro = activeId === 'introduction' || activeId === 'theming';
  const entryIndex = DOC_ENTRIES.findIndex((e) => e.id === activeId);
  const activeEntry: DocEntry | null = entryIndex >= 0 ? DOC_ENTRIES[entryIndex] : null;
  const prevEntry = entryIndex > 0 ? DOC_ENTRIES[entryIndex - 1] : null;
  const nextEntry = entryIndex >= 0 && entryIndex < DOC_ENTRIES.length - 1 ? DOC_ENTRIES[entryIndex + 1] : null;

  useEffect(() => {
    setViewMode('preview');
    setCrumbOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setStyleOpen(false);
      }
      if (crumbRef.current && !crumbRef.current.contains(e.target as Node)) {
        setCrumbOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const currentCode = activeEntry
    ? codeLang === 'react'
      ? activeEntry.reactCode ?? ''
      : codeLang === 'html'
        ? activeEntry.htmlCode ?? ''
        : activeEntry.cli ?? ''
    : '';

  const copyCode = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    onToast('Copied to clipboard.');
    setTimeout(() => setCopied(false), 1600);
  };

  const components = DOC_ENTRIES.filter((e) => e.category === 'Components');
  const blocks = DOC_ENTRIES.filter((e) => e.category === 'Blocks');
  const searchResults = DOC_ENTRIES.filter(
    (e) =>
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.description.toLowerCase().includes(query.toLowerCase())
  );

  const renderSidebarBody = (onNavigate?: () => void) => {
    const go = (id: string) => {
      onSelect(id);
      onNavigate?.();
    };

    return (
      <div className="flex flex-col h-full">
        {/* Sidebar Header (Unswitch screenshot style) */}
        <div className="flex items-center justify-between px-3.5 pt-4 pb-3">
          <button
            type="button"
            onClick={() => go('introduction')}
            className="inline-flex items-baseline gap-1.5 bg-transparent border-0 cursor-pointer p-0 text-left"
          >
            <LogoMark size={20} className="self-center mr-1" />
            <span className="text-[1rem] font-semibold tracking-tight text-[var(--ink)]">
              metro/ui
            </span>
            <span className="text-[0.7rem] text-[var(--ink-3)] font-normal">v1.0</span>
          </button>
          <button
            type="button"
            className="metro-btn-icon !w-7 !h-7"
            onClick={() => (onNavigate ? onNavigate() : setDesktopSidebar(false))}
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            {onNavigate ? <IconX size={16} /> : <IconSidebar size={16} />}
          </button>
        </div>

        {/* Sunken Search Bar */}
        <div className="px-3 mb-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[var(--r-page)] bg-[var(--sunken)]/70 border border-[var(--line)]/70 text-[0.87rem] text-[var(--ink-3)] hover:border-[var(--line-strong)] cursor-pointer transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <IconSearch size={15} />
              <span>Search</span>
            </span>
            <Kbd>⌘ K</Kbd>
          </button>
        </div>

        {/* Scrollable Navigation Rows */}
        <div className="flex-1 overflow-y-auto metro-scroll px-2.5 pb-4 space-y-0.5">
          <button
            type="button"
            className="metro-nav-row"
            data-active={activeId === 'introduction'}
            onClick={() => go('introduction')}
          >
            <span className="inline-flex items-center gap-2.5">
              <IconGrid size={16} />
              <span>Start</span>
            </span>
          </button>

          <button
            type="button"
            className="metro-nav-row"
            data-active={activeId === 'theming'}
            onClick={() => go('theming')}
          >
            <span className="inline-flex items-center gap-2.5">
              <IconSettings size={16} />
              <span>Theming &amp; Tokens</span>
            </span>
          </button>

          {/* Collapsible Components Section */}
          <div className="pt-3 mt-2 border-t border-[var(--line)]/60">
            <button
              type="button"
              onClick={() => setComponentsExpanded((v) => !v)}
              className="w-full flex items-center justify-between px-2.5 py-1.5 text-[0.78rem] font-medium text-[var(--ink-3)] hover:text-[var(--ink)] bg-transparent border-0 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className={`inline-block transition-transform ${componentsExpanded ? 'rotate-0' : '-rotate-90'}`}>▾</span>
                <span>Components</span>
              </span>
              <span className="metro-nav-count">{components.length}</span>
            </button>

            {componentsExpanded && (
              <div className="space-y-0.5 mt-0.5">
                {components.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="metro-nav-row !py-1.5 !text-[0.86rem]"
                    data-active={activeId === c.id}
                    onClick={() => go(c.id)}
                  >
                    <span className="truncate">{c.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Collapsible Blocks Section */}
          <div className="pt-2.5 mt-2 border-t border-[var(--line)]/60">
            <button
              type="button"
              onClick={() => setBlocksExpanded((v) => !v)}
              className="w-full flex items-center justify-between px-2.5 py-1.5 text-[0.78rem] font-medium text-[var(--ink-3)] hover:text-[var(--ink)] bg-transparent border-0 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className={`inline-block transition-transform ${blocksExpanded ? 'rotate-0' : '-rotate-90'}`}>▾</span>
                <span>Templates</span>
              </span>
              <span className="metro-nav-count">{blocks.length + 1}</span>
            </button>

            {blocksExpanded && (
              <div className="space-y-0.5 mt-0.5">
                {blocks.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    className="metro-nav-row !py-1.5 !text-[0.86rem]"
                    data-active={activeId === b.id}
                    onClick={() => go(b.id)}
                  >
                    <span className="truncate">{b.title}</span>
                  </button>
                ))}
                <a
                  href="./html/starter.html"
                  className="metro-nav-row !py-1.5 !text-[0.86rem] no-underline"
                >
                  <span>Plain HTML Starter</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Status Bar (Unswitch screenshot style) */}
        <div className="border-t border-[var(--line)] px-3.5 py-2.5 flex items-center justify-between text-xs text-[var(--ink-2)]">
          <span className="inline-flex items-center gap-2 font-medium">
            <span className="w-2 h-2 rounded-full bg-[var(--ok)]" />
            <span>{depth === 'flat3d' ? 'Flat 3D' : 'Flat'} · Blur {blur === 'on' ? 'On' : 'Off'}</span>
          </span>
          <span className="text-[var(--ink-3)]">Inter Var</span>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex bg-[var(--bg)]">
      {/* Desktop Unswitch-style Fixed Sidebar */}
      {desktopSidebar && (
        <aside className="hidden lg:flex w-64 shrink-0 flex-col sticky top-0 h-screen bg-[var(--surface)] border-r border-[var(--line)] z-30">
          {renderSidebarBody()}
        </aside>
      )}

      {/* Right Main Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Minimal Frosted Sticky Header */}
        <header className="metro-nav !h-14" data-scrolled="true">
          <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="lg:hidden">
                <Button variant="icon" onClick={() => setSidebarOpen(true)} aria-label="Open sidebar">
                  <IconMenu size={18} />
                </Button>
              </div>
              {!desktopSidebar && (
                <div className="hidden lg:block">
                  <Button variant="icon" onClick={() => setDesktopSidebar(true)} aria-label="Open sidebar">
                    <IconSidebar size={18} />
                  </Button>
                </div>
              )}

              <nav className="hidden md:flex items-center gap-5 text-[0.95rem] font-light tracking-tight">
                <button
                  type="button"
                  onClick={() => onSelect('introduction')}
                  className={`bg-transparent border-0 cursor-pointer transition-colors ${
                    activeId === 'introduction' ? 'text-[var(--ink)] font-medium' : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
                  }`}
                >
                  start
                </button>
                <button
                  type="button"
                  onClick={() => onSelect('button')}
                  className={`bg-transparent border-0 cursor-pointer transition-colors ${
                    activeEntry?.category === 'Components' ? 'text-[var(--ink)] font-medium' : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
                  }`}
                >
                  components
                </button>
                <button
                  type="button"
                  onClick={() => onSelect('start-screen')}
                  className={`bg-transparent border-0 cursor-pointer transition-colors ${
                    activeEntry?.category === 'Blocks' ? 'text-[var(--ink)] font-medium' : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
                  }`}
                >
                  blocks
                </button>
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-[var(--r-page)] border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)] text-xs font-medium text-[var(--ink)] cursor-pointer transition-colors"
                  onClick={() => setStyleOpen((o) => !o)}
                  aria-label="Customize Flat 3D, Blur and Palette"
                  aria-expanded={styleOpen}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-[2px] border border-white/40 shrink-0"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <span>{depth === 'flat3d' ? 'Flat 3D' : 'Flat'}</span>
                  <span className="hidden sm:inline text-[var(--ink-3)]">
                    · Blur {blur === 'on' ? 'On' : 'Off'}
                  </span>
                  <span className="text-[var(--ink-3)] text-[0.68rem]">▾</span>
                </button>
              </div>

              <a
                href="https://github.com/faturnangin/metro-ui"
                target="_blank"
                rel="noreferrer"
                className="metro-btn-icon"
                aria-label="GitHub repository"
                title="View source on GitHub"
              >
                <Github size={17} />
              </a>

              <Button variant="icon" onClick={toggleTheme} aria-label="Toggle light or dark mode">
                {theme === 'light' ? <IconMoon size={17} /> : <IconSun size={17} />}
              </Button>
            </div>
          </div>
        </header>

        {/* Theme & Style Popover — rendered outside <header> so backdrop-filter works natively */}
        {styleOpen && (
          <div
            ref={popoverRef}
            className="metro-float fixed top-15 right-4 sm:right-6 w-72 p-4 z-70"
          >
            <div className="mb-3">
              <div className="metro-eyebrow mb-2">Surface Depth</div>
              <div className="grid grid-cols-2 gap-1.5">
                {(['flat', 'flat3d'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDepth(d)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-[var(--r-page)] border cursor-pointer ${
                      depth === d
                        ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                        : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--line)]'
                    }`}
                  >
                    {d === 'flat' ? 'Flat' : 'Flat 3D'}
                  </button>
                ))}
              </div>
            </div>
            <div className="mb-3">
              <div className="metro-eyebrow mb-2">Background Blur</div>
              <div className="grid grid-cols-2 gap-1.5">
                {(['on', 'off'] as const).map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBlur(b)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-[var(--r-page)] border cursor-pointer ${
                      blur === b
                        ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                        : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--line)]'
                    }`}
                  >
                    {b === 'on' ? 'Blur On' : 'Solid'}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="metro-eyebrow mb-2">Palette</div>
              <div className="grid grid-cols-4 gap-1.5">
                {METRO_PALETTES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    title={p.label}
                    onClick={() => setPalette(p.id)}
                    className={`h-7 rounded-[2px] border-2 cursor-pointer ${
                      palette === p.id ? 'border-[var(--ink)]' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: p.swatch }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Main Content + Optional Right TOC */}
        <div className="flex-1 flex min-w-0">
          <main key={activeId} className="flex-1 min-w-0 px-5 sm:px-8 lg:px-10 py-8 metro-page-enter">
            {isIntro ? (
              introContent
            ) : activeEntry ? (
              <div className={activeEntry.category === 'Blocks' ? 'w-full space-y-8' : 'max-w-4xl space-y-8'}>
                <div className="space-y-2 relative z-40">
                  <div className="text-xs font-medium text-[var(--ink-3)] flex items-center gap-1.5">
                    <div className="relative" ref={crumbRef}>
                      <button
                        type="button"
                        onClick={() => setCrumbOpen((o) => !o)}
                        aria-expanded={crumbOpen}
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 -ml-1.5 rounded-[var(--r-xs)] bg-transparent border-0 text-xs font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--sunken)] cursor-pointer transition-colors"
                      >
                        <span>{activeEntry.category}</span>
                        <span className="text-[0.65rem] text-[var(--ink-3)]">▾</span>
                      </button>

                      {crumbOpen && (
                        <div className="metro-dropdown absolute left-0 mt-1.5 max-h-72 overflow-y-auto metro-scroll" role="menu">
                          {(activeEntry.category === 'Blocks' ? blocks : components).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              role="menuitem"
                              className={`metro-dropdown-item ${
                                item.id === activeEntry.id ? '!bg-[color-mix(in_oklab,var(--accent-soft)_52%,transparent)] !text-[var(--accent)] font-semibold' : ''
                              }`}
                              onClick={() => {
                                onSelect(item.id);
                                setCrumbOpen(false);
                              }}
                            >
                              <span className="truncate">{item.title}</span>
                              {item.id === activeEntry.id && <IconCheck size={13} />}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <span>/</span>
                    <span className="text-[var(--ink)]">{activeEntry.title}</span>
                  </div>
                  <h1 className="text-4xl font-light tracking-tight text-[var(--ink)]">
                    {activeEntry.title}
                  </h1>
                  <p className="text-[1.02rem] text-[var(--ink-2)] leading-relaxed">
                    {activeEntry.description}
                  </p>
                </div>

                <section id="preview" className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[var(--line)]">
                    <Tabs
                      items={[
                        { id: 'preview', label: 'Preview' },
                        { id: 'code', label: 'Code' },
                      ]}
                      activeId={viewMode}
                      onChange={(id) => setViewMode(id as 'preview' | 'code')}
                      className="!border-b-0"
                      tabClassName="!text-sm !py-2.5"
                    />
                    <div className="text-xs text-[var(--ink-3)] hidden sm:block">
                      {depth === 'flat3d' ? 'Flat 3D' : 'Flat'} · Blur {blur === 'on' ? 'On' : 'Off'}
                    </div>
                  </div>

                  {viewMode === 'preview' ? (
                    activeEntry.category === 'Blocks' ? (
                      <div className="w-full">{activeEntry.renderPreview(onToast)}</div>
                    ) : (
                      <Card className="min-h-[260px] p-6 sm:p-10 flex items-center justify-center relative z-20 overflow-visible">
                        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[var(--r-page)]">
                          <div
                            aria-hidden="true"
                            className="absolute -top-16 -right-12 w-56 h-56 rounded-full opacity-18 blur-3xl"
                            style={{ backgroundColor: 'var(--accent)' }}
                          />
                        </div>
                        <div className="relative z-10 w-full flex justify-center">
                          {activeEntry.renderPreview(onToast)}
                        </div>
                      </Card>
                    )
                  ) : (
                    <div className="bg-[#0b1220] text-[#e8eefb] rounded-[var(--r-page)] border border-[#263450] overflow-hidden">
                      <div className="flex items-center justify-between px-4 border-b border-[#263450]">
                        <div className="flex items-center gap-4">
                          {(['react', 'html', 'cli'] as const).map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              onClick={() => setCodeLang(lang)}
                              className={`py-2.5 text-xs font-medium bg-transparent border-0 border-b-2 cursor-pointer transition-colors ${
                                codeLang === lang
                                  ? 'border-[#4c86f7] text-white'
                                  : 'border-transparent text-[#8b99b5] hover:text-white'
                              }`}
                            >
                              {lang === 'react' ? 'React (TSX)' : lang === 'html' ? 'Plain HTML' : 'CLI'}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => copyCode(currentCode)}
                          className="inline-flex items-center gap-1.5 text-xs text-[#a9b6cf] hover:text-white bg-transparent border-0 cursor-pointer py-1.5"
                        >
                          {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                          {copied ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre className="p-5 overflow-x-auto text-[0.84rem] leading-relaxed font-mono m-0 text-[#dbeafe]">
                        <code>{currentCode}</code>
                      </pre>
                    </div>
                  )}
                </section>

                {activeEntry.cli && (
                  <section id="installation" className="space-y-2.5">
                    <h2 className="text-xl font-medium tracking-tight text-[var(--ink)]">Installation</h2>
                    <div className="bg-[#0b1220] text-[#dbeafe] rounded-[var(--r-page)] border border-[#263450] px-4 py-3 flex items-center justify-between gap-3 font-mono text-xs sm:text-sm">
                      <code className="overflow-x-auto">{activeEntry.cli}</code>
                      <button
                        type="button"
                        onClick={() => copyCode(activeEntry.cli!)}
                        className="text-[#a9b6cf] hover:text-white bg-transparent border-0 cursor-pointer shrink-0"
                        aria-label="Copy CLI command"
                      >
                        <IconCopy size={15} />
                      </button>
                    </div>
                    {activeEntry.cssClasses && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {activeEntry.cssClasses.map((cls) => (
                          <code
                            key={cls}
                            className="text-xs font-mono px-2 py-0.5 rounded-[var(--r-xs)] bg-[var(--sunken)] border border-[var(--line)] text-[var(--ink-2)]"
                          >
                            {cls}
                          </code>
                        ))}
                      </div>
                    )}
                  </section>
                )}

                {activeEntry.props && activeEntry.props.length > 0 && (
                  <section id="api" className="space-y-3">
                    <h2 className="text-xl font-medium tracking-tight text-[var(--ink)]">API Reference</h2>
                    <div className="metro-card overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-[var(--line)] bg-[var(--sunken)]/60">
                            <th className="py-2.5 px-4 font-semibold text-[var(--ink)]">Prop</th>
                            <th className="py-2.5 px-4 font-semibold text-[var(--ink)]">Type</th>
                            <th className="py-2.5 px-4 font-semibold text-[var(--ink)]">Default</th>
                            <th className="py-2.5 px-4 font-semibold text-[var(--ink)]">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          {activeEntry.props.map((row) => (
                            <tr key={row.name} className="border-b border-[var(--line)] last:border-0">
                              <td className="py-2.5 px-4 font-mono text-xs text-[var(--accent)] font-medium">{row.name}</td>
                              <td className="py-2.5 px-4 font-mono text-xs text-[var(--ink-2)]">{row.type}</td>
                              <td className="py-2.5 px-4 font-mono text-xs text-[var(--ink-3)]">{row.defaultVal}</td>
                              <td className="py-2.5 px-4 text-xs text-[var(--ink-2)]">{row.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                <div className="flex items-center justify-between pt-6 border-t border-[var(--line)]">
                  {prevEntry ? (
                    <Button variant="secondary" size="sm" onClick={() => onSelect(prevEntry.id)}>
                      ← {prevEntry.title}
                    </Button>
                  ) : (
                    <Button variant="secondary" size="sm" onClick={() => onSelect('introduction')}>
                      ← Start
                    </Button>
                  )}
                  {nextEntry && (
                    <Button variant="secondary" size="sm" onClick={() => onSelect(nextEntry.id)}>
                      {nextEntry.title} →
                    </Button>
                  )}
                </div>
              </div>
            ) : null}
          </main>

          {activeEntry && activeEntry.category !== 'Blocks' && (
            <aside className="hidden xl:block w-48 shrink-0 py-10 pr-6 sticky top-14 h-[calc(100vh-3.5rem)] text-xs space-y-2">
              <div className="font-semibold text-[var(--ink)] mb-2">On This Page</div>
              <a href="#preview" className="block text-[var(--ink-2)] hover:text-[var(--ink)] no-underline">Preview &amp; Code</a>
              {activeEntry.cli && (
                <a href="#installation" className="block text-[var(--ink-2)] hover:text-[var(--ink)] no-underline">Installation</a>
              )}
              {activeEntry.props && (
                <a href="#api" className="block text-[var(--ink-2)] hover:text-[var(--ink)] no-underline">API Reference</a>
              )}
            </aside>
          )}
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-70 lg:hidden flex">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 w-64 max-w-[82vw] h-full bg-[var(--surface)] border-r border-[var(--line)]">
            {renderSidebarBody(() => setSidebarOpen(false))}
          </div>
        </div>
      )}

      {/* Command Search Ctrl+K Modal */}
      <Modal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Search components"
        subtitle="Jump to any component or block"
      >
        <input
          autoFocus
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a component (e.g. carousel, calendar, slider)..."
          className="metro-input mb-3"
        />
        <div className="space-y-1 max-h-64 overflow-y-auto metro-scroll">
          {searchResults.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelect(item.id);
                setSearchOpen(false);
                setQuery('');
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-[var(--r-page)] bg-transparent hover:bg-[var(--sunken)] border-0 cursor-pointer text-left"
            >
              <span className="text-sm font-medium text-[var(--ink)]">{item.title}</span>
              <span className="text-xs text-[var(--ink-3)]">{item.category}</span>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
};
