import React, { useState } from 'react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Dropdown,
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconClock,
  IconGrid,
  IconHeadphones,
  IconMail,
  IconSettings,
  IconShield,
  IconSpark,
  Input,
  ScrollArea,
  Select,
  Slider,
  Spinner,
  Switch,
  Tabs,
  Tile,
  Waveform,
} from '../react';

/* ==========================================================================
   Block 1: Windows 8 / Metro Animated Start Screen
   ========================================================================== */
export const WindowsStartScreenBlock: React.FC<{ onToast: (msg: string) => void }> = ({
  onToast,
}) => {
  const [animKey, setAnimKey] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [editMode, setEditMode] = useState(false);

  return (
    <div className="metro-card relative isolate overflow-hidden p-5 sm:p-8 bg-[var(--bg)]">
      {/* Ambient glow orbs so frosted glass tiles shine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[14%] w-72 h-72 rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: 'var(--accent)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[8%] w-72 h-72 rounded-full opacity-22 blur-3xl"
        style={{ backgroundColor: 'var(--tile-hot)' }}
      />

      {/* Start Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-baseline gap-4">
          <h3 className="text-4xl sm:text-5xl font-extralight tracking-tight text-[var(--ink)]">
            Start
          </h3>
          <span className="text-xs font-medium text-[var(--ink-3)] hidden sm:inline">
            Sunday, December 27 · 12:14 PM
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setAnimKey((k) => k + 1);
              onToast('Replayed Windows Metro tile cascade!');
            }}
          >
            ↻ Replay animation
          </Button>
          <Button
            variant={editMode ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setEditMode((e) => !e)}
          >
            {editMode ? 'Done' : 'Edit tiles'}
          </Button>
          <div className="flex items-center gap-2 pl-1">
            <span className="text-xs font-medium text-[var(--ink)] hidden sm:inline">sbfatur</span>
            <Avatar initials="SF" size="sm" status="online" />
          </div>
        </div>
      </div>

      {/* Animated Metro Mosaic Grid */}
      <div
        key={animKey}
        className="relative z-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 auto-rows-[118px]"
      >
        {/* Wide Hero Audio Tile */}
        <Tile
          variant="accent"
          className={`col-span-2 row-span-2 p-5 metro-animate-tile cursor-pointer ${editMode ? 'metro-tile-jiggle ring-2 ring-white/70 border-dashed' : ''}`}
          onClick={() => setPlaying((p) => !p)}
        >
          <div className="flex items-center justify-between text-xs text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <IconHeadphones size={14} /> Morning brief
            </span>
            <span>02:14</span>
          </div>
          <div>
            <div className="text-2xl font-light tracking-tight leading-tight mb-3">
              Beta shifts to March 9
            </div>
            <Waveform playing={playing} className="text-white" />
          </div>
          <div className="text-xs font-semibold text-white/90">
            {playing ? '❚❚ Playing · Tap to pause' : '▶ Paused · Tap to resume'}
          </div>
        </Tile>

        {/* Live Tile Peek: Mail (auto-cycles + instant hover peek) */}
        <Tile
          variant="deep"
          className={`col-span-2 row-span-1 metro-animate-tile metro-tile-peek metro-tile-live-peek cursor-pointer ${editMode ? 'metro-tile-jiggle ring-2 ring-white/50' : ''}`}
          onClick={() => onToast('Opened Mail (4 unread).')}
        >
          <div className="metro-tile-peek-inner">
            <div className="metro-tile-peek-face">
              <div className="flex items-start justify-between">
                <span className="text-3xl font-light leading-none">4</span>
                <IconMail size={18} className="text-white/70" />
              </div>
              <div className="flex items-center justify-between text-xs text-white/85">
                <span>Mail · Unread</span>
                <span className="text-white/60">Hover to peek ↑</span>
              </div>
            </div>
            <div className="metro-tile-peek-face metro-tile-peek-face-back justify-center gap-1.5">
              <div className="flex items-center justify-between text-[0.7rem] uppercase tracking-wider text-white/65 font-semibold">
                <span>Latest message</span>
                <IconMail size={13} />
              </div>
              <div className="text-sm font-semibold text-white">Maya Okafor</div>
              <div className="text-xs text-white/80 truncate">
                Re: Beta launch checklist ready for review...
              </div>
            </div>
          </div>
        </Tile>

        {/* Weather Tile */}
        <Tile
          variant="glass"
          className={`col-span-1 row-span-1 p-4 metro-animate-tile cursor-pointer ${editMode ? 'metro-tile-jiggle' : ''}`}
          onClick={() => onToast('Weather updated: 29°C Jakarta.')}
        >
          <div className="flex items-start justify-between">
            <span className="text-2xl font-light text-[var(--ink)]">29°</span>
            <IconSpark size={16} className="text-[var(--accent)] metro-icon-float" />
          </div>
          <div className="text-xs text-[var(--ink-2)]">Jakarta</div>
        </Tile>

        {/* Tasks Count Tile */}
        <Tile
          variant="surface"
          className={`col-span-1 row-span-1 p-4 metro-animate-tile cursor-pointer ${editMode ? 'metro-tile-jiggle' : ''}`}
          onClick={() => onToast('6 tasks remaining today.')}
        >
          <div className="flex items-start justify-between">
            <span className="text-2xl font-light text-[var(--ink)]">6</span>
            <IconCheck size={16} className="text-[var(--ok)]" />
          </div>
          <div className="text-xs text-[var(--ink-2)]">Tasks today</div>
        </Tile>

        {/* Wide Calendar Tile */}
        <Tile
          variant="deep"
          className="col-span-2 row-span-1 p-4 metro-animate-tile cursor-pointer"
          onClick={() => onToast('3:00 PM · Unload the kiln (Kiln room).')}
        >
          <div className="flex items-start justify-between">
            <span className="text-2xl font-light">3:00 PM</span>
            <IconCalendar size={17} className="text-white/75" />
          </div>
          <div className="text-xs text-white/85">Unload the kiln · Kiln room</div>
        </Tile>

        {/* Alert Approvals Tile */}
        <Tile
          variant="hot"
          className={`col-span-2 row-span-1 !flex-row items-center justify-between p-4 metro-animate-tile metro-tile-pulse cursor-pointer ${editMode ? 'metro-tile-jiggle' : ''}`}
          onClick={() => onToast('2 drafted emails waiting for your OK.')}
        >
          <div className="flex items-center gap-3">
            <IconShield size={22} />
            <div>
              <div className="text-[0.7rem] uppercase tracking-wider text-white/80 font-semibold">
                Waiting for you
              </div>
              <div className="text-base font-semibold">2 draft approvals</div>
            </div>
          </div>
          <IconArrowRight size={18} />
        </Tile>

        {/* Small Utility Tiles Row */}
        <Tile
          variant="surface"
          className={`col-span-1 row-span-1 p-3.5 metro-animate-tile cursor-pointer ${editMode ? 'metro-tile-jiggle' : ''}`}
          onClick={() => onToast('Opened Settings.')}
        >
          <IconSettings size={20} className="text-[var(--ink-2)]" />
          <span className="text-xs font-medium text-[var(--ink)]">Settings</span>
        </Tile>

        <Tile
          variant="glass"
          className={`col-span-1 row-span-1 p-3.5 metro-animate-tile cursor-pointer ${editMode ? 'metro-tile-jiggle' : ''}`}
          onClick={() => onToast('Opened Scheduled tasks.')}
        >
          <IconClock size={20} className="text-[var(--accent)] metro-icon-float" />
          <span className="text-xs font-medium text-[var(--ink)]">Routines</span>
        </Tile>

        <Tile
          variant="accent"
          className={`col-span-2 row-span-1 !flex-row items-center justify-between p-4 metro-animate-tile cursor-pointer ${editMode ? 'metro-tile-jiggle' : ''}`}
          onClick={() => onToast('All components ready to copy.')}
        >
          <div className="flex items-center gap-3">
            <IconGrid size={20} />
            <div>
              <div className="text-sm font-semibold">metro/ui Catalog</div>
              <div className="text-xs text-white/80">14 components · Flat 3D</div>
            </div>
          </div>
          <span className="text-xs font-semibold bg-white/15 px-2 py-1 rounded-[2px]">v1.0</span>
        </Tile>
      </div>
    </div>
  );
};

/* ==========================================================================
   Block 2: Metro Analytics Dashboard
   ========================================================================== */
const CHART_DATA: Record<'7d' | '30d' | '90d', number[]> = {
  '7d': [42, 68, 54, 86, 72, 94, 65],
  '30d': [58, 46, 74, 82, 60, 91, 88],
  '90d': [35, 52, 64, 78, 85, 79, 96],
};

export const AnalyticsDashboardBlock: React.FC<{ onToast: (msg: string) => void }> = ({
  onToast,
}) => {
  const [range, setRange] = useState<'7d' | '30d' | '90d'>('7d');
  const [live, setLive] = useState(true);
  const bars = CHART_DATA[range];

  return (
    <div className="metro-card p-5 sm:p-6 space-y-5 bg-[var(--bg)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="metro-eyebrow">Live Workspace</div>
          <h3 className="text-2xl font-light tracking-tight text-[var(--ink)]">
            Analytics Dashboard
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Switch checked={live} onChange={setLive} label="Live sync" />
          <Dropdown
            triggerLabel="Export"
            align="right"
            items={[
              { id: 'csv', label: 'Export CSV', onSelect: () => onToast('Exported analytics.csv') },
              { id: 'pdf', label: 'Export PDF', onSelect: () => onToast('Exported report.pdf') },
              { id: 'json', label: 'Copy JSON', onSelect: () => onToast('Copied metrics JSON') },
            ]}
          />
        </div>
      </div>

      {/* KPI Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Revenue', value: '$48.2K', badge: '+18%', variant: 'ok' as const, tone: 'accent' as const },
          { label: 'Active Users', value: '12,480', badge: '+9.4%', variant: 'ok' as const, tone: 'deep' as const },
          { label: 'Conversion', value: '4.62%', badge: '+0.8%', variant: 'accent' as const, tone: 'surface' as const },
          { label: 'Avg. Latency', value: '42ms', badge: 'Optimal', variant: 'neutral' as const, tone: 'glass' as const },
        ].map((kpi) => (
          <Tile key={kpi.label} variant={kpi.tone} className="p-4 min-h-[116px] metro-animate-tile">
            <div className="flex items-center justify-between gap-1">
              <span className="text-xs opacity-80">{kpi.label}</span>
              <Badge variant={kpi.variant} className="!text-[0.65rem] !px-1.5 !py-0.5">
                {kpi.badge}
              </Badge>
            </div>
            <div className="text-2xl sm:text-3xl font-light tracking-tight">{kpi.value}</div>
          </Tile>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-4">
        {/* Bar Chart */}
        <Card className="lg:col-span-7 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[var(--ink)]">Traffic Overview</span>
            <Tabs
              items={[
                { id: '7d', label: '7D' },
                { id: '30d', label: '30D' },
                { id: '90d', label: '90D' },
              ]}
              activeId={range}
              onChange={(id) => setRange(id as '7d' | '30d' | '90d')}
              className="!border-b-0"
              tabClassName="!text-xs !py-1"
            />
          </div>
          <div className="flex items-end gap-3 h-40 pt-4 border-b border-[var(--line)]">
            {bars.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div
                  className="w-full rounded-t-[2px] transition-all duration-300"
                  style={{
                    height: `${val}%`,
                    backgroundColor: i === bars.length - 1 ? 'var(--accent)' : 'var(--accent-line)',
                  }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[0.7rem] text-[var(--ink-3)] font-mono">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <span key={d} className="flex-1 text-center">{d}</span>
            ))}
          </div>
        </Card>

        {/* Activity Feed */}
        <Card className="lg:col-span-5 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--ink)]">Recent Activity</span>
            <Badge variant="accent">Live</Badge>
          </div>
          <ScrollArea maxHeight="260px" className="!border-0 !bg-transparent !rounded-none divide-y divide-[var(--line)] pr-1">
            {[
              ['MO', 'Maya Okafor', 'Approved launch email draft', '2m ago'],
              ['JW', 'Jonas Weber', 'Updated Flat 3D bevel tokens', '18m ago'],
              ['NP', 'Nadia Patel', 'Exported Q1 design deck', '1h ago'],
              ['DC', 'David Chen', 'Switched palette to Teal', '3h ago'],
            ].map(([init, name, action, time]) => (
              <div key={name} className="py-3 flex items-center gap-3 first:pt-1 last:pb-1">
                <Avatar initials={init} size="sm" status="online" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-[var(--ink)] truncate">{name}</div>
                  <div className="text-xs text-[var(--ink-2)] truncate">{action}</div>
                </div>
                <span className="text-[0.7rem] text-[var(--ink-3)] shrink-0 tabular-nums">{time}</span>
              </div>
            ))}
          </ScrollArea>
        </Card>
      </div>
    </div>
  );
};

/* ==========================================================================
   Block 3: Metro Settings & Control Center
   ========================================================================== */
export const SettingsPanelBlock: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const [section, setSection] = useState<'display' | 'permissions'>('display');
  const [blurStrength, setBlurStrength] = useState(18);
  const [opacity, setOpacity] = useState(60);
  const [autoSave, setAutoSave] = useState(true);
  const [requireOk, setRequireOk] = useState(true);
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      onToast('Settings saved to local workspace.');
    }, 600);
  };

  return (
    <div className="metro-card overflow-hidden grid md:grid-cols-12 min-h-[380px]">
      <aside className="md:col-span-4 border-b md:border-b-0 md:border-r border-[var(--line)] bg-[var(--surface)] p-4 space-y-1">
        <div className="metro-eyebrow px-2.5 mb-2">Control Center</div>
        <button
          type="button"
          className="metro-nav-row"
          data-active={section === 'display'}
          onClick={() => setSection('display')}
        >
          <span>Display &amp; Glass</span>
        </button>
        <button
          type="button"
          className="metro-nav-row"
          data-active={section === 'permissions'}
          onClick={() => setSection('permissions')}
        >
          <span>Privacy &amp; Approvals</span>
        </button>
      </aside>

      <div className="md:col-span-8 p-5 sm:p-6 bg-[var(--bg)] flex flex-col justify-between gap-6">
        {section === 'display' ? (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-light text-[var(--ink)]">Display &amp; Glass</h3>
              <p className="text-xs text-[var(--ink-3)] mt-0.5">
                Tune frosted blur strength and surface opacity in real time.
              </p>
            </div>
            <Slider
              label="Backdrop blur"
              value={blurStrength}
              min={0}
              max={32}
              unit="px"
              onChange={setBlurStrength}
            />
            <Slider
              label="Glass surface opacity"
              value={opacity}
              min={20}
              max={100}
              unit="%"
              onChange={setOpacity}
            />
            <div className="relative overflow-hidden rounded-[var(--r-page)] border border-[var(--line)] p-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 left-10 w-36 h-36 rounded-full opacity-55 blur-xl"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <div
                className="relative z-10 p-3 rounded-[var(--r-page)] border border-[var(--line)] text-xs font-medium text-[var(--ink)]"
                style={{
                  backdropFilter: `blur(${blurStrength}px)`,
                  WebkitBackdropFilter: `blur(${blurStrength}px)`,
                  backgroundColor: `rgba(255, 255, 255, ${opacity / 100})`,
                }}
              >
                Live glass preview · blur({blurStrength}px) · opacity {opacity}%
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-light text-[var(--ink)]">Privacy &amp; Approvals</h3>
              <p className="text-xs text-[var(--ink-3)] mt-0.5">
                Control default rules for connected apps and outgoing drafts.
              </p>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--ink)]">Workspace owner email</label>
              <Input defaultValue="sbfatur@gmail.com" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--ink)]">Default permission mode</label>
              <Select defaultValue="Ask first">
                <option>Ask first</option>
                <option>Read only</option>
                <option>Read and write</option>
              </Select>
            </div>
            <div className="flex flex-col gap-2.5 pt-1">
              <Checkbox checked={requireOk} onChange={setRequireOk} label="Require approval before sending emails" />
              <Switch checked={autoSave} onChange={setAutoSave} label="Auto-save drafts locally" />
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-3 border-t border-[var(--line)]">
          <Button variant="secondary" size="sm" onClick={() => onToast('Changes discarded.')}>
            Reset
          </Button>
          <Button variant="primary" size="sm" onClick={handleSave} disabled={saving}>
            {saving && <Spinner size="sm" />}
            <span>{saving ? 'Saving...' : 'Save changes'}</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
