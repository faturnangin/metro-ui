import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  Loader2,
  Mail,
  Plus,
  RefreshCw,
  Send,
  Trash2,
} from 'lucide-react';
import {
  Accordion,
  ApprovalCard,
  ApprovalStatus,
  Avatar,
  Badge,
  Button,
  Calendar,
  Card,
  Carousel,
  Checkbox,
  Collapsible,
  DataTable,
  DateRangePicker,
  DateTimePicker,
  Dropdown,
  IconCalendar,
  IconHeadphones,
  IconMail,
  IconMoon,
  Input,
  Kbd,
  Modal,
  Popover,
  RadioGroup,
  ScrollArea,
  SearchButton,
  SearchableSelect,
  Select,
  Slider,
  Spinner,
  Switch,
  Tabs,
  Textarea,
  Tile,
  Waveform,
  Win8TiltTile,
} from '../react';
import { CatchupDemo } from '../templates/CatchupDemo';
import { WorkflowPipeline } from '../templates/WorkflowPipeline';
import {
  AnalyticsDashboardBlock,
  SettingsPanelBlock,
  WindowsStartScreenBlock,
} from '../templates/MetroBlocks';

export interface PropRow {
  name: string;
  type: string;
  defaultVal: string;
  description: string;
}

export interface DocEntry {
  id: string;
  title: string;
  category: 'Getting Started' | 'Components' | 'Blocks';
  description: string;
  cli?: string;
  cssClasses?: string[];
  reactCode?: string;
  htmlCode?: string;
  props?: PropRow[];
  renderPreview: (onToast: (msg: string) => void) => React.ReactNode;
}

const CardPreview: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const [status, setStatus] = useState<ApprovalStatus>('pending');
  const [playing, setPlaying] = useState(true);
  return (
    <div className="w-full max-w-3xl space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <Tile variant="accent" className="sm:col-span-7 min-h-[175px] p-5">
          <div className="flex items-center gap-2 text-xs text-white/85">
            <IconHeadphones size={14} /> Morning brief
          </div>
          <div>
            <div className="text-2xl font-light tracking-tight mb-2.5">Beta shifts to March 9</div>
            <Waveform playing={playing} className="text-white" />
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="self-start text-xs font-semibold text-white/90 bg-transparent border-0 cursor-pointer p-0"
          >
            {playing ? '❚❚ Pause' : '▶ Play'} · 2:14
          </button>
        </Tile>
        <div className="sm:col-span-5 flex flex-col gap-3">
          <Tile variant="deep" className="flex-1 p-4">
            <div className="flex justify-between">
              <span className="text-2xl font-light">3:00 PM</span>
              <IconCalendar size={16} className="text-white/75" />
            </div>
            <span className="text-xs text-white/80">Unload the kiln · Kiln room</span>
          </Tile>
          <Tile variant="glass" className="flex-1 p-4">
            <div className="flex justify-between">
              <span className="text-2xl font-light">4</span>
              <IconMail size={16} className="text-[var(--ink-3)]" />
            </div>
            <span className="text-xs text-[var(--ink-2)]">Unread inbox items</span>
          </Tile>
        </div>
      </div>

      <ApprovalCard
        title="Send email"
        subtitle="From you@example.com · Ask first"
        status={status}
        meta={[
          { label: 'To', value: 'maya.patel@northwind.example' },
          { label: 'Subject', value: 'Re: Beta timeline shift to March 9' },
        ]}
        body="Confirming we've moved the beta launch target to March 9 so the onboarding checklist finishes cleanly."
        onApprove={() => {
          setStatus('approved');
          onToast('Approved in preview. No real email was sent.');
        }}
        onHold={() => {
          setStatus('held');
          onToast('Reply paused for edits.');
        }}
        onReject={() => {
          setStatus('cancelled');
          onToast('Stopped in preview.');
        }}
      />
    </div>
  );
};

const FormInputPreview: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const [checked, setChecked] = useState(true);
  const [notify, setNotify] = useState(false);
  const [blurOn, setBlurOn] = useState(true);
  const [role, setRole] = useState('ask');
  const [city, setCity] = useState('Jakarta');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onToast(`Saved! Location: ${city} · Mode: ${role}`);
      }}
      className="w-full max-w-lg space-y-5 text-left"
    >
      <SearchButton onClick={() => onToast('Press Ctrl K to search globally.')} />

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[var(--ink)]">Project name</label>
          <Input placeholder="e.g. Metro Design System" />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[var(--ink)]">Standard Select</label>
          <Select defaultValue="Ask first">
            <option>Ask first</option>
            <option>Read only</option>
            <option>Read and write</option>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-[var(--ink)]">Searchable Select (Combobox)</label>
        <SearchableSelect
          value={city}
          onChange={setCity}
          options={['Jakarta', 'Bandung', 'Surabaya', 'Yogyakarta', 'Bali', 'Singapore', 'Tokyo', 'London']}
          placeholder="Search city..."
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-[var(--ink)]">Notes</label>
        <Textarea placeholder="Add context or instructions..." />
      </div>

      <div className="grid sm:grid-cols-2 gap-4 pt-1 border-t border-[var(--line)]">
        <div className="space-y-2.5">
          <div className="metro-eyebrow">Checkboxes &amp; Switch</div>
          <Checkbox checked={checked} onChange={setChecked} label="Require OK before send" />
          <Checkbox checked={notify} onChange={setNotify} label="Email summary digest" />
          <Switch checked={blurOn} onChange={setBlurOn} label="Glass blur enabled" />
        </div>
        <div className="space-y-2.5">
          <div className="metro-eyebrow">Radio Group</div>
          <RadioGroup
            name="perm-role"
            value={role}
            onChange={setRole}
            options={[
              { value: 'readonly', label: 'Read only', description: 'Inspect data safely' },
              { value: 'ask', label: 'Ask first', description: 'Confirm before changes' },
              { value: 'auto', label: 'Auto approve', description: 'Run immediately' },
            ]}
          />
        </div>
      </div>

      <Button type="submit" variant="primary" className="w-full">
        Save settings
      </Button>
    </form>
  );
};

const TabsPreview: React.FC = () => {
  const [tab, setTab] = useState('calendar');
  return (
    <div className="w-full max-w-lg space-y-4">
      <Tabs
        items={[
          { id: 'calendar', label: 'calendar' },
          { id: 'tasks', label: 'tasks', count: 6 },
          { id: 'projects', label: 'projects' },
          { id: 'inbox', label: 'inbox', count: 4 },
        ]}
        activeId={tab}
        onChange={setTab}
        tabClassName="!text-lg"
      />
      <Card className="p-4 text-sm text-[var(--ink-2)]">
        Showing view: <strong className="text-[var(--ink)]">{tab}</strong>
      </Card>
    </div>
  );
};

const SliderPreview: React.FC = () => {
  const [blurPx, setBlurPx] = useState(14);
  const [opacity, setOpacity] = useState(72);
  return (
    <div className="w-full max-w-sm space-y-5">
      <Slider label="Backdrop blur" value={blurPx} min={0} max={28} unit="px" onChange={setBlurPx} />
      <Slider label="Glass surface opacity" value={opacity} min={20} max={100} unit="%" onChange={setOpacity} />
    </div>
  );
};

const CalendarPreview: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 w-full items-start">
    <div className="space-y-2">
      <div className="metro-eyebrow">Single Date + Year Picker</div>
      <Calendar
        selectedDay={27}
        onSelectDay={(d) => onToast(`Selected ${d.toDateString()}`)}
      />
    </div>
    <div className="space-y-2">
      <div className="metro-eyebrow">Date Range Picker</div>
      <DateRangePicker
        onChange={(s, e) => {
          if (e) onToast(`Range: ${s.toLocaleDateString()} → ${e.toLocaleDateString()}`);
        }}
      />
    </div>
    <div className="space-y-2">
      <div className="metro-eyebrow">Date &amp; Time Picker</div>
      <DateTimePicker
        onChange={(dt) => onToast(`DateTime: ${dt.toLocaleString()}`)}
      />
    </div>
  </div>
);

const ToastModalPreview: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap gap-2.5">
      <Button variant="primary" onClick={() => onToast('Changes saved successfully.')}>
        Show Toast
      </Button>
      <Button variant="secondary" onClick={() => onToast('Approved in preview. No email sent.')}>
        Approval Toast
      </Button>
      <Button variant="ghost" onClick={() => setOpen(true)}>
        Open Modal
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Connections"
        subtitle="Blurred backdrop modal"
      >
        <p className="text-sm text-[var(--ink-2)] mb-4">
          Press <Kbd>Esc</Kbd> or click outside to close.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="primary" size="sm" onClick={() => { setOpen(false); onToast('Saved.'); }}>Save</Button>
        </div>
      </Modal>
    </div>
  );
};

const TABLE_ROWS = [
  { id: 1, name: 'Maya Okafor', role: 'Design Lead', status: 'Active', updated: '2m ago' },
  { id: 2, name: 'Jonas Weber', role: 'Frontend Eng', status: 'Pending', updated: '18m ago' },
  { id: 3, name: 'Nadia Patel', role: 'Product Manager', status: 'Active', updated: '1h ago' },
  { id: 4, name: 'David Chen', role: 'Systems Arch', status: 'Active', updated: '3h ago' },
  { id: 5, name: 'Siti Rahma', role: 'QA Engineer', status: 'Paused', updated: 'Yesterday' },
  { id: 6, name: 'Lucas Meyer', role: 'DevOps', status: 'Active', updated: 'Dec 26' },
  { id: 7, name: 'Amina Yusuf', role: 'UX Researcher', status: 'Pending', updated: 'Dec 25' },
  { id: 8, name: 'Tomoko Sato', role: 'Data Analyst', status: 'Active', updated: 'Dec 24' },
  { id: 9, name: 'Budi Santoso', role: 'Backend Eng', status: 'Paused', updated: 'Dec 23' },
  { id: 10, name: 'Clara Silva', role: 'Brand Designer', status: 'Active', updated: 'Dec 22' },
];

const TablePreview: React.FC = () => {
  const [query, setQuery] = useState('');
  const filtered = TABLE_ROWS.filter(
    (r) =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.role.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="w-full space-y-6 text-left">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="metro-eyebrow">Paginated Data Table</div>
          <Input
            placeholder="Filter by name or role..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="!w-60 !py-1.5 !text-xs"
          />
        </div>

        <DataTable
          data={filtered}
          paginated
          pageSize={4}
          pageSizeOptions={[4, 6, 10]}
          columns={[
            { key: 'name', label: 'Member', render: (r) => <span className="font-medium">{r.name}</span> },
            { key: 'role', label: 'Role', render: (r) => <span className="text-[var(--ink-2)]">{r.role}</span> },
            {
              key: 'status',
              label: 'Status',
              render: (r) => (
                <Badge variant={r.status === 'Active' ? 'ok' : r.status === 'Pending' ? 'warn' : 'neutral'}>
                  {r.status}
                </Badge>
              ),
            },
            { key: 'updated', label: 'Updated', align: 'right', render: (r) => <span className="text-xs text-[var(--ink-3)] tabular-nums">{r.updated}</span> },
          ]}
        />
      </div>
    </div>
  );
};

const ModalPopoverPreview: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const [infoOpen, setInfoOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="primary" onClick={() => setInfoOpen(true)}>
        Open Modal
      </Button>
      <Button variant="danger" onClick={() => setConfirmOpen(true)}>
        Confirm Dialog
      </Button>

      <Popover
        title="Quick Filter"
        align="left"
        trigger={<Button variant="secondary">Open Popover ▾</Button>}
      >
        <div className="space-y-2.5 text-left">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[var(--ink)]">Workspace name</label>
            <Input placeholder="e.g. Retail ERP" className="!py-1.5 !text-xs" />
          </div>
          <Button
            variant="primary"
            size="sm"
            className="w-full"
            onClick={() => onToast('Popover filter applied.')}
          >
            Apply filter
          </Button>
        </div>
      </Popover>

      <Modal
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        title="Project Settings"
        subtitle="Scrollable modal with blurred backdrop"
      >
        <div className="space-y-4 text-sm text-[var(--ink-2)]">
          <p>
            Modals automatically constrain height to <code className="font-mono text-xs">88vh</code>,
            keep the header and close button pinned, and scroll smoothly inside.
          </p>
          <div className="flex justify-end gap-2 pt-3 border-t border-[var(--line)]">
            <Button variant="secondary" size="sm" onClick={() => setInfoOpen(false)}>Cancel</Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setInfoOpen(false);
                onToast('Settings saved.');
              }}
            >
              Save changes
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Delete record?"
        subtitle="This action cannot be undone."
      >
        <div className="space-y-4 text-sm text-[var(--ink-2)]">
          <p>Are you sure you want to permanently remove this draft from your workspace?</p>
          <div className="flex justify-end gap-2 pt-3 border-t border-[var(--line)]">
            <Button variant="secondary" size="sm" onClick={() => setConfirmOpen(false)}>Keep it</Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                setConfirmOpen(false);
                onToast('Draft deleted (simulated).');
              }}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export const DOC_ENTRIES: DocEntry[] = [
  {
    id: 'button',
    title: 'Button',
    category: 'Components',
    description: 'Crisp Metro buttons with Flat or Flat 3D specular bevels, icon buttons, and disabled state.',
    cli: 'node scripts/add.mjs button',
    cssClasses: ['.metro-btn', '.metro-btn-primary', '.metro-btn-secondary', '.metro-btn-danger', '.metro-btn-ghost', '.metro-btn-icon'],
    reactCode: `import { Button } from './react';
import { Send, Download, Plus, Trash2, Loader2, RefreshCw, ArrowRight, Mail } from 'lucide-react';

<div className="flex flex-wrap gap-2">
  <Button variant="primary"><Send size={15} /> Send email</Button>
  <Button variant="secondary"><Download size={15} /> Download</Button>
  <Button variant="primary"><Plus size={15} /> New project</Button>
  <Button variant="danger"><Trash2 size={15} /> Delete</Button>
  <Button variant="secondary">Continue <ArrowRight size={15} /></Button>
  <Button variant="primary" disabled><Loader2 size={15} className="animate-spin" /> Sending...</Button>
  <Button variant="secondary"><RefreshCw size={15} className="animate-spin" /> Syncing</Button>
  <Button variant="icon" aria-label="Mail"><Mail size={16} /></Button>
</div>`,
    htmlCode: `<!-- Standard Buttons -->
<div class="flex flex-wrap items-center gap-2.5">
  <button type="button" class="metro-btn metro-btn-primary">Primary</button>
  <button type="button" class="metro-btn metro-btn-secondary">Secondary</button>
  <button type="button" class="metro-btn metro-btn-danger">Approval</button>
  <button type="button" class="metro-btn metro-btn-ghost">Ghost</button>
  <button type="button" class="metro-btn metro-btn-primary" disabled>Disabled</button>
</div>

<!-- Lucide Icon Buttons (include https://unpkg.com/lucide@latest) -->
<div class="flex flex-wrap items-center gap-2.5 mt-4">
  <button type="button" class="metro-btn metro-btn-primary">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
    Send email
  </button>
  <button type="button" class="metro-btn metro-btn-secondary">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
    Download
  </button>
  <button type="button" class="metro-btn metro-btn-primary">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
    New project
  </button>
  <button type="button" class="metro-btn metro-btn-danger">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
    Delete
  </button>
  <button type="button" class="metro-btn-icon" aria-label="Mail">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  </button>
</div>

<!-- Animated Spinning Icon Buttons -->
<div class="flex flex-wrap items-center gap-2.5 mt-4">
  <button type="button" class="metro-btn metro-btn-primary" disabled>
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="animate-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
    Sending...
  </button>
  <button type="button" class="metro-btn metro-btn-secondary">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="animate-spin"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
    Syncing
  </button>
</div>`,
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'ghost' | 'danger' | 'icon'", defaultVal: "'primary'", description: 'Visual style.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Button size scale.' },
      { name: 'disabled', type: 'boolean', defaultVal: 'false', description: 'Disables interaction and dims button.' },
    ],
    renderPreview: () => (
      <div className="space-y-5 w-full flex flex-col items-center">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Approval</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="icon" aria-label="Theme"><IconMoon size={16} /></Button>
          <Button variant="primary" disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-4 border-t border-[var(--line)] w-full">
          <Button variant="primary"><Send size={15} /> Send email</Button>
          <Button variant="secondary"><Download size={15} /> Download</Button>
          <Button variant="primary"><Plus size={15} /> New project</Button>
          <Button variant="danger"><Trash2 size={15} /> Delete</Button>
          <Button variant="secondary">Continue <ArrowRight size={15} /></Button>
          <Button variant="icon" aria-label="Mail"><Mail size={16} /></Button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-4 border-t border-[var(--line)] w-full">
          <Button variant="primary" disabled>
            <Loader2 size={15} className="animate-spin" />
            Sending...
          </Button>
          <Button variant="secondary">
            <RefreshCw size={15} className="animate-spin" />
            Syncing
          </Button>
          <Button variant="icon" aria-label="Refreshing">
            <RefreshCw size={16} className="animate-spin" />
          </Button>
        </div>
      </div>
    ),
  },
  {
    id: 'card',
    title: 'Card',
    category: 'Components',
    description: 'Metro Live Tiles (accent, deep navy, alert, frosted glass) and interactive Approval Cards.',
    cli: 'node scripts/add.mjs card',
    cssClasses: ['.metro-card', '.metro-tile', '.metro-tile-accent', '.metro-tile-deep', '.metro-tile-glass', '.metro-approval-card'],
    reactCode: `import { Tile, ApprovalCard } from './react';

<Tile variant="deep" className="p-5">
  <span className="text-2xl font-light">3:00 PM</span>
  <span className="text-xs text-white/80">Unload the kiln</span>
</Tile>`,
    htmlCode: `<!-- Metro Live Tile Mosaic -->
<div class="grid grid-cols-1 sm:grid-cols-12 gap-3">
  <div class="metro-tile metro-tile-accent sm:col-span-7 min-h-[175px] p-5">
    <span class="text-xs text-white/85">Morning brief</span>
    <div class="text-2xl font-light">Beta shifts to March 9</div>
    <span class="text-xs font-semibold text-white/90">▶ 2:14</span>
  </div>
  <div class="sm:col-span-5 flex flex-col gap-3">
    <div class="metro-tile metro-tile-deep flex-1 p-4">
      <span class="text-2xl font-light">3:00 PM</span>
      <span class="text-xs text-white/80">Unload the kiln · Kiln room</span>
    </div>
    <div class="metro-tile metro-tile-glass flex-1 p-4">
      <span class="text-2xl font-light">4</span>
      <span class="text-xs text-[var(--ink-2)]">Unread inbox items</span>
    </div>
  </div>
</div>

<!-- Interactive Approval Card (handled by metro-vanilla.js) -->
<div class="metro-approval-card p-5 mt-4" data-status="pending">
  <div class="flex items-start justify-between gap-2 mb-3">
    <div>
      <h4 class="text-[0.98rem] font-semibold">Send email</h4>
      <p class="text-xs text-[var(--ink-3)]">From you@example.com · Ask first</p>
    </div>
    <span class="metro-badge metro-badge-hot" data-approval-badge>Needs your OK</span>
  </div>
  <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs mb-3">
    <dt class="text-[var(--ink-3)] font-medium">To</dt>
    <dd>maya.patel@northwind.example</dd>
    <dt class="text-[var(--ink-3)] font-medium">Subject</dt>
    <dd>Re: Beta timeline shift to March 9</dd>
  </dl>
  <div class="rounded-[var(--r-page)] bg-[var(--sunken)] border border-[var(--line)] p-3 text-sm mb-4">
    Confirming we've moved the beta launch target to March 9 so the onboarding checklist finishes cleanly.
  </div>
  <div class="flex flex-wrap gap-2">
    <button type="button" class="metro-btn metro-btn-primary !py-1.5 !px-3 !text-xs" data-approval-action="approve">Send</button>
    <button type="button" class="metro-btn metro-btn-secondary !py-1.5 !px-3 !text-xs" data-approval-action="hold">Ask for changes</button>
    <button type="button" class="metro-btn metro-btn-ghost !py-1.5 !px-3 !text-xs" data-approval-action="reject">Don't send</button>
  </div>
</div>`,
    props: [
      { name: 'variant', type: "'accent' | 'deep' | 'hot' | 'surface' | 'glass'", defaultVal: "'surface'", description: 'Tile surface variant.' },
      { name: 'status', type: "'pending' | 'approved' | 'held' | 'cancelled'", defaultVal: "'pending'", description: 'ApprovalCard state.' },
    ],
    renderPreview: (onToast) => <CardPreview onToast={onToast} />,
  },
  {
    id: 'form-input',
    title: 'Form and input',
    category: 'Components',
    description: 'Complete form controls: Search bar, Input, Select, Textarea, Checkbox, and square Metro Switch.',
    cli: 'node scripts/add.mjs form-input',
    cssClasses: ['.metro-input', '.metro-select', '.metro-checkbox', '.metro-switch'],
    reactCode: `import { Input, Select, Textarea, Checkbox, Switch, Button } from './react';

<form className="space-y-4">
  <Input placeholder="Project name" />
  <Select><option>Ask first</option></Select>
  <Textarea placeholder="Notes..." />
  <Checkbox checked={ok} onChange={setOk} label="Require OK" />
  <Switch checked={blur} onChange={setBlur} label="Glass blur" />
  <Button type="submit">Save</Button>
</form>`,
    htmlCode: `<form class="max-w-lg space-y-5" onsubmit="event.preventDefault(); MetroUI.toast('Settings saved!');">
  <!-- Search Button -->
  <button type="button" data-open-modal="search-modal"
    class="w-full flex items-center justify-between px-3 py-2 rounded-[var(--r-page)] bg-[var(--surface)] border border-[var(--line)] text-sm text-[var(--ink-3)]">
    <span>Search</span>
    <kbd class="metro-kbd">Ctrl K</kbd>
  </button>

  <!-- Input & Styled Select -->
  <div class="grid sm:grid-cols-2 gap-4">
    <div class="space-y-1.5">
      <label class="text-xs font-semibold">Project name</label>
      <input type="text" class="metro-input" placeholder="e.g. Metro Design System" />
    </div>
    <div class="space-y-1.5">
      <label class="text-xs font-semibold">Standard Select</label>
      <select class="metro-select">
        <option>Ask first</option>
        <option>Read only</option>
        <option>Read and write</option>
      </select>
    </div>
  </div>

  <!-- Searchable Select (Combobox — auto-wired by metro-vanilla.js) -->
  <div class="relative space-y-1.5" data-dropdown-wrap data-searchable-select>
    <label class="text-xs font-semibold">Searchable Select (Combobox)</label>
    <button type="button" data-dropdown-trigger class="metro-input flex items-center justify-between text-left cursor-pointer">
      <span data-ss-label>Jakarta</span>
      <span class="text-xs text-[var(--ink-3)]">▾</span>
    </button>
    <div hidden data-dropdown-menu class="metro-dropdown absolute left-0 right-0 mt-1.5 space-y-1.5 !p-2">
      <input type="text" data-ss-search class="metro-input !py-1.5 !text-xs" placeholder="Search city..." />
      <div class="max-h-44 overflow-y-auto metro-scroll space-y-0.5">
        <button type="button" data-ss-option class="metro-dropdown-item !bg-[var(--accent-soft)] !text-[var(--accent)]">Jakarta</button>
        <button type="button" data-ss-option class="metro-dropdown-item">Bandung</button>
        <button type="button" data-ss-option class="metro-dropdown-item">Surabaya</button>
        <button type="button" data-ss-option class="metro-dropdown-item">Yogyakarta</button>
        <button type="button" data-ss-option class="metro-dropdown-item">Bali</button>
        <button type="button" data-ss-option class="metro-dropdown-item">Singapore</button>
      </div>
    </div>
  </div>

  <!-- Textarea -->
  <div class="space-y-1.5">
    <label class="text-xs font-semibold">Notes</label>
    <textarea class="metro-input min-h-[84px]" placeholder="Add context or instructions..."></textarea>
  </div>

  <!-- Checkboxes, Switch & Radio Group -->
  <div class="grid sm:grid-cols-2 gap-4 pt-3 border-t border-[var(--line)]">
    <div class="space-y-2.5">
      <label class="flex items-center gap-2 text-sm cursor-pointer">
        <input type="checkbox" class="metro-checkbox" checked />
        <span>Require OK before send</span>
      </label>
      <label class="flex items-center gap-2 text-sm cursor-pointer">
        <input type="checkbox" class="metro-checkbox" />
        <span>Email summary digest</span>
      </label>
      <label class="inline-flex items-center gap-2.5 cursor-pointer">
        <button type="button" role="switch" aria-checked="true" data-checked="true" class="metro-switch">
          <span class="metro-switch-thumb"></span>
        </button>
        <span class="text-sm font-medium">Glass blur enabled</span>
      </label>
    </div>

    <div class="space-y-2" role="radiogroup">
      <label class="flex items-start gap-2.5 text-sm cursor-pointer">
        <input type="radio" name="perm-role" value="readonly" class="metro-radio mt-0.5" />
        <span><strong class="block font-medium">Read only</strong><small class="text-xs text-[var(--ink-3)]">Inspect data safely</small></span>
      </label>
      <label class="flex items-start gap-2.5 text-sm cursor-pointer">
        <input type="radio" name="perm-role" value="ask" class="metro-radio mt-0.5" checked />
        <span><strong class="block font-medium">Ask first</strong><small class="text-xs text-[var(--ink-3)]">Confirm before changes</small></span>
      </label>
      <label class="flex items-start gap-2.5 text-sm cursor-pointer">
        <input type="radio" name="perm-role" value="auto" class="metro-radio mt-0.5" />
        <span><strong class="block font-medium">Auto approve</strong><small class="text-xs text-[var(--ink-3)]">Run immediately</small></span>
      </label>
    </div>
  </div>

  <button type="submit" class="metro-btn metro-btn-primary w-full">Save settings</button>
</form>`,
    props: [
      { name: 'placeholder', type: 'string', defaultVal: 'undefined', description: 'Placeholder text.' },
      { name: 'checked', type: 'boolean', defaultVal: 'false', description: 'Controlled Checkbox / Switch state.' },
    ],
    renderPreview: (onToast) => <FormInputPreview onToast={onToast} />,
  },
  {
    id: 'carousel',
    title: 'Carousel',
    category: 'Components',
    description: 'Interactive Metro Live Tile carousel with dot indicators and previous/next controls.',
    cli: 'node scripts/add.mjs carousel',
    cssClasses: ['.metro-tile'],
    reactCode: `import { Carousel } from './react';

<Carousel slides={[
  { id: '1', eyebrow: 'Morning brief', title: 'Beta shifts to March 9', description: 'Two replies waiting for your OK.', tone: 'accent' },
  { id: '2', eyebrow: 'Schedule', title: '3:00 PM Kiln room', description: 'Afternoon check-in ready.', tone: 'deep' },
]} />`,
    htmlCode: `<!-- Interactive Carousel (powered by metro-vanilla.js) -->
<div data-metro-carousel class="max-w-xl">
  <div data-carousel-slide class="metro-tile metro-tile-accent min-h-[200px] p-6">
    <div class="flex justify-between text-xs uppercase tracking-wider opacity-80 font-semibold">
      <span>Morning brief</span><span data-carousel-count>1 / 3</span>
    </div>
    <div class="my-4">
      <h3 class="text-2xl font-light">Beta shifts to March 9</h3>
      <p class="text-sm opacity-85 mt-1">Two replies prepared and paused on Ask first.</p>
    </div>
    <div class="flex items-center justify-between">
      <div class="flex gap-1.5">
        <button type="button" data-carousel-dot="0" class="h-1.5 w-6 bg-current border-0 cursor-pointer rounded-[1px]"></button>
        <button type="button" data-carousel-dot="1" class="h-1.5 w-2 bg-current border-0 cursor-pointer rounded-[1px] opacity-35"></button>
        <button type="button" data-carousel-dot="2" class="h-1.5 w-2 bg-current border-0 cursor-pointer rounded-[1px] opacity-35"></button>
      </div>
      <div class="flex gap-1.5">
        <button type="button" data-carousel-prev class="px-2.5 py-1 text-xs rounded-[2px] bg-black/20 text-white border-0 cursor-pointer">←</button>
        <button type="button" data-carousel-next class="px-2.5 py-1 text-xs rounded-[2px] bg-black/20 text-white border-0 cursor-pointer">→</button>
      </div>
    </div>
  </div>

  <div data-carousel-slide hidden class="metro-tile metro-tile-deep min-h-[200px] p-6">
    <div class="flex justify-between text-xs uppercase tracking-wider opacity-80 font-semibold">
      <span>Calendar</span><span>2 / 3</span>
    </div>
    <div class="my-4">
      <h3 class="text-2xl font-light">3:00 PM · Unload the kiln</h3>
      <p class="text-sm opacity-85 mt-1">Timeline view across 8 AM, 1 PM, and 6 PM.</p>
    </div>
    <div class="flex items-center justify-between">
      <div class="flex gap-1.5">
        <button type="button" data-carousel-dot="0" class="h-1.5 w-2 bg-current border-0 cursor-pointer rounded-[1px] opacity-35"></button>
        <button type="button" data-carousel-dot="1" class="h-1.5 w-6 bg-current border-0 cursor-pointer rounded-[1px]"></button>
        <button type="button" data-carousel-dot="2" class="h-1.5 w-2 bg-current border-0 cursor-pointer rounded-[1px] opacity-35"></button>
      </div>
      <div class="flex gap-1.5">
        <button type="button" data-carousel-prev class="px-2.5 py-1 text-xs rounded-[2px] bg-black/20 text-white border-0 cursor-pointer">←</button>
        <button type="button" data-carousel-next class="px-2.5 py-1 text-xs rounded-[2px] bg-black/20 text-white border-0 cursor-pointer">→</button>
      </div>
    </div>
  </div>

  <div data-carousel-slide hidden class="metro-tile metro-tile-hot min-h-[200px] p-6">
    <div class="flex justify-between text-xs uppercase tracking-wider opacity-80 font-semibold">
      <span>Approvals</span><span>3 / 3</span>
    </div>
    <div class="my-4">
      <h3 class="text-2xl font-light">2 items waiting for you</h3>
      <p class="text-sm opacity-85 mt-1">High-contrast banner ensures nothing slips past.</p>
    </div>
    <div class="flex items-center justify-between">
      <div class="flex gap-1.5">
        <button type="button" data-carousel-dot="0" class="h-1.5 w-2 bg-current border-0 cursor-pointer rounded-[1px] opacity-35"></button>
        <button type="button" data-carousel-dot="1" class="h-1.5 w-2 bg-current border-0 cursor-pointer rounded-[1px] opacity-35"></button>
        <button type="button" data-carousel-dot="2" class="h-1.5 w-6 bg-current border-0 cursor-pointer rounded-[1px]"></button>
      </div>
      <div class="flex gap-1.5">
        <button type="button" data-carousel-prev class="px-2.5 py-1 text-xs rounded-[2px] bg-black/20 text-white border-0 cursor-pointer">←</button>
        <button type="button" data-carousel-next class="px-2.5 py-1 text-xs rounded-[2px] bg-black/20 text-white border-0 cursor-pointer">→</button>
      </div>
    </div>
  </div>
</div>`,
    props: [
      { name: 'slides', type: 'CarouselSlide[]', defaultVal: '[]', description: 'Array of slide content & tile tones.' },
    ],
    renderPreview: () => (
      <div className="w-full max-w-xl">
        <Carousel
          slides={[
            { id: 's1', eyebrow: 'Morning brief', title: 'Beta shifts to March 9', description: 'Two concise replies prepared and paused on Ask first.', tone: 'accent' },
            { id: 's2', eyebrow: 'Calendar', title: '3:00 PM · Unload the kiln', description: 'Timeline view across 8 AM, 1 PM, and 6 PM.', tone: 'deep' },
            { id: 's3', eyebrow: 'Approvals', title: '2 items waiting for you', description: 'High-contrast terracotta banner ensures nothing slips past.', tone: 'hot' },
            { id: 's4', eyebrow: 'Glass Blur', title: 'Frosted backdrop surface', description: 'Softens shapes behind while keeping crisp contrast.', tone: 'glass' },
          ]}
        />
      </div>
    ),
  },
  {
    id: 'spinner',
    title: 'Spinner',
    category: 'Components',
    description: 'Lightweight CSS loading spinners in small, medium, and large sizes plus loading buttons.',
    cli: 'node scripts/add.mjs spinner',
    cssClasses: ['.metro-spinner', '.metro-spinner-sm', '.metro-spinner-lg'],
    reactCode: `import { Spinner, Button } from './react';

<div className="flex items-center gap-6">
  <Spinner size="sm" />
  <Spinner size="md" label="Syncing inbox..." />
  <Spinner size="lg" />
</div>`,
    htmlCode: `<!-- Ring Spinners & Loading Button -->
<div class="flex flex-wrap items-center gap-6">
  <span class="metro-spinner metro-spinner-sm" role="status"></span>
  <span class="inline-flex items-center gap-2 text-sm text-[var(--ink-2)]">
    <span class="metro-spinner"></span> Syncing inbox...
  </span>
  <span class="metro-spinner metro-spinner-lg" role="status"></span>
  <button type="button" class="metro-btn metro-btn-secondary !py-1.5 !px-3 !text-xs" disabled>
    <span class="metro-spinner metro-spinner-sm"></span> Loading...
  </button>
</div>

<!-- Windows Metro Sweeping 5-Dot Progress Indicator -->
<div class="flex flex-col items-center gap-2 pt-4 mt-4 border-t border-[var(--line)]">
  <span class="text-xs text-[var(--ink-3)] font-medium">Windows Metro 5-Dot Progress</span>
  <div class="metro-progress-dots" role="status" aria-label="Loading">
    <span></span><span></span><span></span><span></span><span></span>
  </div>
</div>`,
    props: [
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Spinner diameter.' },
      { name: 'label', type: 'string', defaultVal: 'undefined', description: 'Optional accessible status text.' },
    ],
    renderPreview: () => (
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-wrap items-center gap-6">
          <Spinner size="sm" />
          <Spinner size="md" label="Syncing inbox..." />
          <Spinner size="lg" />
          <Button variant="secondary" size="sm" disabled>
            <Spinner size="sm" />
            <span>Loading...</span>
          </Button>
        </div>
        <div className="flex flex-col items-center gap-2 pt-2 border-t border-[var(--line)] w-full">
          <span className="text-xs text-[var(--ink-3)] font-medium">Windows Metro 5-Dot Progress</span>
          <div className="metro-progress-dots" role="status" aria-label="Loading">
            <span /><span /><span /><span /><span />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'tab',
    title: 'Tab',
    category: 'Components',
    description: 'Minimal underlined Metro tabs inspired by the Unswitch Start screen header.',
    cli: 'node scripts/add.mjs tab',
    cssClasses: ['.metro-tabs', '.metro-tab'],
    reactCode: `import { Tabs } from './react';

<Tabs
  items={[
    { id: 'calendar', label: 'calendar' },
    { id: 'tasks', label: 'tasks', count: 6 },
    { id: 'inbox', label: 'inbox', count: 4 },
  ]}
  activeId={tab}
  onChange={setTab}
/>`,
    htmlCode: `<!-- Underlined Metro Tabs with Panels (powered by metro-vanilla.js) -->
<div class="metro-tabs" role="tablist">
  <button type="button" class="metro-tab !text-lg" role="tab" aria-selected="true" data-metro-group="demo" data-metro-tab="calendar">calendar</button>
  <button type="button" class="metro-tab !text-lg" role="tab" aria-selected="false" data-metro-group="demo" data-metro-tab="tasks">tasks <span class="ml-1 text-xs text-[var(--ink-3)]">6</span></button>
  <button type="button" class="metro-tab !text-lg" role="tab" aria-selected="false" data-metro-group="demo" data-metro-tab="inbox">inbox <span class="ml-1 text-xs text-[var(--ink-3)]">4</span></button>
</div>
<div class="metro-card p-4 mt-3 text-sm" data-metro-panel-group="demo" data-metro-panel="calendar">Calendar view active.</div>
<div class="metro-card p-4 mt-3 text-sm" data-metro-panel-group="demo" data-metro-panel="tasks" hidden>6 tasks scheduled today.</div>
<div class="metro-card p-4 mt-3 text-sm" data-metro-panel-group="demo" data-metro-panel="inbox" hidden>4 unread emails awaiting triage.</div>`,
    props: [
      { name: 'items', type: 'TabItem[]', defaultVal: '[]', description: 'Tabs with id, label, and optional count.' },
      { name: 'activeId', type: 'string', defaultVal: '—', description: 'Selected tab id.' },
    ],
    renderPreview: () => <TabsPreview />,
  },
  {
    id: 'scroll-area',
    title: 'Scroll area',
    category: 'Components',
    description: 'Clean container with custom thin Metro scrollbars for long feeds, notes, and logs.',
    cli: 'node scripts/add.mjs scroll-area',
    cssClasses: ['.metro-scroll-area', '.metro-scroll'],
    reactCode: `import { ScrollArea } from './react';

<ScrollArea maxHeight="220px" className="p-3">
  {/* Long scrollable list */}
</ScrollArea>`,
    htmlCode: `<div class="metro-scroll-area metro-scroll max-w-md divide-y divide-[var(--line)]" style="max-height:210px">
  <div class="px-4 py-3 hover:bg-[var(--sunken)]/50">
    <div class="text-sm font-medium">Maya Okafor</div>
    <div class="text-xs text-[var(--ink-3)]">Hey, can you hear me? · Just now</div>
  </div>
  <div class="px-4 py-3 hover:bg-[var(--sunken)]/50">
    <div class="text-sm font-medium">Jonas Weber</div>
    <div class="text-xs text-[var(--ink-3)]">Beta timeline review notes · 28 min ago</div>
  </div>
  <div class="px-4 py-3 hover:bg-[var(--sunken)]/50">
    <div class="text-sm font-medium">Nadia at Harbor Print</div>
    <div class="text-xs text-[var(--ink-3)]">Proof approved for Q1 deck · 1 hr ago</div>
  </div>
  <div class="px-4 py-3 hover:bg-[var(--sunken)]/50">
    <div class="text-sm font-medium">Ash glaze</div>
    <div class="text-xs text-[var(--ink-3)]">Two parts wood ash, one part clay · 56 min ago</div>
  </div>
</div>`,
    props: [
      { name: 'maxHeight', type: 'string', defaultVal: "'220px'", description: 'Maximum height before scrolling.' },
    ],
    renderPreview: () => (
      <ScrollArea maxHeight="210px" className="w-full max-w-md divide-y divide-[var(--line)]">
        {[
          ['Maya Okafor', 'Hey, can you hear me? · Just now'],
          ['Jonas Weber', 'Beta timeline review notes · 28 min ago'],
          ['Nadia at Harbor Print', 'Proof approved for Q1 deck · 1 hr ago'],
          ['Ash glaze', 'Two parts wood ash, one part clay · 56 min ago'],
          ['Kiln room', '3:00 PM reminder scheduled · Today'],
          ['Design tokens', 'Flat 3D bevel contrast verified · Yesterday'],
          ['Security check', 'Ask first enabled for Gmail · Mon'],
        ].map(([title, meta]) => (
          <div key={title} className="px-4 py-3 hover:bg-[var(--sunken)]/50">
            <div className="text-sm font-medium text-[var(--ink)]">{title}</div>
            <div className="text-xs text-[var(--ink-3)] mt-0.5">{meta}</div>
          </div>
        ))}
      </ScrollArea>
    ),
  },
  {
    id: 'calendar',
    title: 'Calendar',
    category: 'Components',
    description: 'Single Calendar with easy Month & Year selectors, Date Range Picker, and DateTime Picker.',
    cli: 'node scripts/add.mjs calendar',
    cssClasses: ['.metro-cal-day'],
    reactCode: `import { Calendar, DateRangePicker, DateTimePicker } from './react';

<Calendar selectedDay={27} onSelectDay={(d) => console.log(d)} />
<DateRangePicker onChange={(start, end) => console.log(start, end)} />
<DateTimePicker onChange={(dt) => console.log(dt)} />`,
    htmlCode: `<!-- All 3 Interactive Pickers (auto-initialized by metro-vanilla.js) -->
<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-start">
  <!-- 1. Single Date + Month & Year Picker -->
  <div class="space-y-2">
    <div class="metro-eyebrow">Single Date + Year Picker</div>
    <div class="metro-card p-4 max-w-xs" data-metro-calendar></div>
  </div>

  <!-- 2. Date Range Picker -->
  <div class="space-y-2">
    <div class="metro-eyebrow">Date Range Picker</div>
    <div class="metro-card p-4 max-w-xs" data-metro-daterange></div>
  </div>

  <!-- 3. Date & Time Picker -->
  <div class="space-y-2">
    <div class="metro-eyebrow">Date &amp; Time Picker</div>
    <div class="metro-card p-4 max-w-xs" data-metro-datetime></div>
  </div>
</div>`,
    props: [
      { name: 'selectedDay', type: 'number', defaultVal: '27', description: 'Initially highlighted day.' },
      { name: 'onSelectDay', type: '(date: Date) => void', defaultVal: 'undefined', description: 'Callback on date click.' },
    ],
    renderPreview: (onToast) => <CalendarPreview onToast={onToast} />,
  },
  {
    id: 'collapsible',
    title: 'Collapsible',
    category: 'Components',
    description: 'Expandable section panel matching the collapsible groups in the Unswitch sidebar.',
    cli: 'node scripts/add.mjs collapsible',
    cssClasses: ['.metro-card'],
    reactCode: `import { Collapsible } from './react';

<Collapsible title="Your data" count={3} defaultOpen>
  <p>Memory, Files, and Notes live locally on your computer.</p>
</Collapsible>`,
    htmlCode: `<div class="max-w-md space-y-2.5">
  <div class="metro-card overflow-hidden">
    <button type="button" data-metro-collapsible aria-expanded="true"
      class="w-full flex items-center justify-between px-4 py-3 bg-transparent border-0 text-sm font-medium cursor-pointer">
      <span>Your data <span class="metro-nav-count ml-1">3</span></span>
      <span>▾</span>
    </button>
    <div class="px-4 pb-4 pt-2 border-t border-[var(--line)] text-sm text-[var(--ink-2)]">
      Memory, Files, and Notes live locally on your computer.
    </div>
  </div>
  <div class="metro-card overflow-hidden">
    <button type="button" data-metro-collapsible aria-expanded="false"
      class="w-full flex items-center justify-between px-4 py-3 bg-transparent border-0 text-sm font-medium cursor-pointer">
      <span>Capabilities <span class="metro-nav-count ml-1">2</span></span>
      <span>▾</span>
    </button>
    <div hidden class="px-4 pb-4 pt-2 border-t border-[var(--line)] text-sm text-[var(--ink-2)]">
      Connections, Skills &amp; Plugins.
    </div>
  </div>
</div>`,
    props: [
      { name: 'title', type: 'string', defaultVal: '—', description: 'Header label.' },
      { name: 'defaultOpen', type: 'boolean', defaultVal: 'false', description: 'Initial open state.' },
      { name: 'count', type: 'number', defaultVal: 'undefined', description: 'Optional right-aligned count.' },
    ],
    renderPreview: () => (
      <div className="w-full max-w-md space-y-2.5">
        <Collapsible title="Your data" count={3} defaultOpen>
          <ul className="space-y-1.5 text-sm text-[var(--ink-2)] m-0 p-0 list-none">
            <li>Memory · 3 saved facts</li>
            <li>Files · Local workspace</li>
            <li>Notes · Ash glaze formula</li>
          </ul>
        </Collapsible>
        <Collapsible title="Capabilities" count={2}>
          <p className="text-sm text-[var(--ink-2)]">Connections, Skills &amp; Plugins.</p>
        </Collapsible>
      </div>
    ),
  },
  {
    id: 'dropdown',
    title: 'Dropdown',
    category: 'Components',
    description: 'Frosted glass popover dropdown menu with keyboard shortcuts and destructive item state.',
    cli: 'node scripts/add.mjs dropdown',
    cssClasses: ['.metro-dropdown', '.metro-dropdown-item', '.metro-dropdown-item-danger'],
    reactCode: `import { Dropdown } from './react';

<Dropdown
  triggerLabel="Actions"
  items={[
    { id: '1', label: 'New chat', shortcut: '⌘N', onSelect: () => {} },
    { id: '2', label: 'Edit tiles', onSelect: () => {} },
    { id: '3', label: 'Delete draft', danger: true, onSelect: () => {} },
  ]}
/>`,
    htmlCode: `<div class="relative inline-block" data-dropdown-wrap>
  <button type="button" data-dropdown-trigger class="metro-btn metro-btn-secondary">
    Workspace actions <span class="text-xs text-[var(--ink-3)]">▾</span>
  </button>
  <div hidden data-dropdown-menu class="metro-dropdown absolute left-0 mt-2" role="menu">
    <button type="button" class="metro-dropdown-item" onclick="MetroUI.toast('Created new chat.')">
      <span>New chat</span><span class="font-mono text-[0.68rem] text-[var(--ink-3)]">⌘N</span>
    </button>
    <button type="button" class="metro-dropdown-item" onclick="MetroUI.toast('Tile edit mode toggled.')">
      <span>Edit tiles</span><span class="font-mono text-[0.68rem] text-[var(--ink-3)]">E</span>
    </button>
    <button type="button" class="metro-dropdown-item metro-dropdown-item-danger" onclick="MetroUI.toast('Draft deleted.')">
      <span>Delete draft</span>
    </button>
  </div>
</div>`,
    props: [
      { name: 'triggerLabel', type: 'string', defaultVal: '—', description: 'Label for the toggle button.' },
      { name: 'items', type: 'DropdownItem[]', defaultVal: '[]', description: 'Menu items list.' },
    ],
    renderPreview: (onToast) => (
      <Dropdown
        triggerLabel="Workspace actions"
        items={[
          { id: '1', label: 'New chat', shortcut: '⌘N', onSelect: () => onToast('Created new chat.') },
          { id: '2', label: 'Edit tiles', shortcut: 'E', onSelect: () => onToast('Tile edit mode toggled.') },
          { id: '3', label: 'Connections', onSelect: () => onToast('Opened Connections.') },
          { id: '4', label: 'Delete draft', danger: true, onSelect: () => onToast('Draft deleted.') },
        ]}
      />
    ),
  },
  {
    id: 'slider',
    title: 'Slider',
    category: 'Components',
    description: 'Sharp rectangular Metro range slider with live tabular value readout.',
    cli: 'node scripts/add.mjs slider',
    cssClasses: ['.metro-slider'],
    reactCode: `import { Slider } from './react';

<Slider label="Backdrop blur" value={14} min={0} max={28} unit="px" onChange={setBlur} />`,
    htmlCode: `<div class="w-full max-w-sm space-y-5">
  <div class="space-y-2">
    <div class="flex justify-between text-xs font-medium">
      <span>Backdrop blur</span>
      <span id="blur-val" class="font-mono text-[var(--ink-3)]">14px</span>
    </div>
    <input type="range" class="metro-slider" min="0" max="28" value="14"
      data-slider-target="blur-val" data-slider-unit="px" />
  </div>
  <div class="space-y-2">
    <div class="flex justify-between text-xs font-medium">
      <span>Glass surface opacity</span>
      <span id="op-val" class="font-mono text-[var(--ink-3)]">72%</span>
    </div>
    <input type="range" class="metro-slider" min="20" max="100" value="72"
      data-slider-target="op-val" data-slider-unit="%" />
  </div>
</div>`,
    props: [
      { name: 'value', type: 'number', defaultVal: '—', description: 'Current numeric value.' },
      { name: 'min / max', type: 'number', defaultVal: '0 / 100', description: 'Allowed numeric bounds.' },
      { name: 'unit', type: 'string', defaultVal: "''", description: 'Suffix displayed next to value.' },
    ],
    renderPreview: () => <SliderPreview />,
  },
  {
    id: 'avatar',
    title: 'Avatar',
    category: 'Components',
    description: 'Square or circular user avatars with initials, optional photo, and live status indicator dots.',
    cli: 'node scripts/add.mjs avatar',
    cssClasses: ['.metro-avatar', '.metro-avatar-circle'],
    reactCode: `import { Avatar } from './react';

<div className="flex items-center gap-3">
  <Avatar initials="MO" status="online" />
  <Avatar initials="JW" shape="circle" status="busy" />
  <Avatar initials="NP" size="lg" status="offline" />
</div>`,
    htmlCode: `<div class="flex flex-wrap items-center gap-4">
  <span class="relative inline-flex">
    <span class="metro-avatar w-8 h-8 text-xs">MO</span>
    <span class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[var(--surface)]" style="background:var(--ok)"></span>
  </span>
  <span class="relative inline-flex">
    <span class="metro-avatar w-10 h-10 text-sm">JW</span>
    <span class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[var(--surface)]" style="background:var(--tile-hot)"></span>
  </span>
  <span class="relative inline-flex">
    <span class="metro-avatar metro-avatar-circle w-10 h-10 text-sm">NP</span>
    <span class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[var(--surface)]" style="background:var(--ok)"></span>
  </span>
  <span class="relative inline-flex">
    <span class="metro-avatar w-12 h-12 text-base">DC</span>
    <span class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[var(--surface)]" style="background:var(--line-strong)"></span>
  </span>
  <!-- Avatar Group -->
  <div class="flex -space-x-2 pl-2">
    <span class="metro-avatar metro-avatar-circle w-8 h-8 text-xs">MO</span>
    <span class="metro-avatar metro-avatar-circle w-8 h-8 text-xs">JW</span>
    <span class="metro-avatar metro-avatar-circle w-8 h-8 text-xs">NP</span>
  </div>
</div>`,
    props: [
      { name: 'initials', type: 'string', defaultVal: '—', description: 'Fallback 2-letter initials.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Avatar dimensions.' },
      { name: 'shape', type: "'square' | 'circle'", defaultVal: "'square'", description: 'Metro square or circle.' },
      { name: 'status', type: "'online' | 'busy' | 'offline'", defaultVal: 'undefined', description: 'Presence dot.' },
    ],
    renderPreview: () => (
      <div className="flex flex-wrap items-center gap-4">
        <Avatar initials="MO" size="sm" status="online" />
        <Avatar initials="JW" size="md" status="busy" />
        <Avatar initials="NP" size="md" shape="circle" status="online" />
        <Avatar initials="DC" size="lg" status="offline" />
        <div className="flex -space-x-2 pl-2">
          <Avatar initials="MO" size="sm" shape="circle" />
          <Avatar initials="JW" size="sm" shape="circle" />
          <Avatar initials="NP" size="sm" shape="circle" />
        </div>
      </div>
    ),
  },
  {
    id: 'accordion',
    title: 'Accordion',
    category: 'Components',
    description: 'Clean hairline FAQ accordion with + / × indicators.',
    cli: 'node scripts/add.mjs accordion',
    cssClasses: ['.metro-accordion-item', '.metro-accordion-trigger'],
    reactCode: `import { Accordion } from './react';

<Accordion items={[
  { id: '1', question: 'Does it use Inter Variable?', answer: 'Yes, bundled locally.' },
]} />`,
    htmlCode: `<div class="border-t border-[var(--line)] max-w-lg">
  <div class="metro-accordion-item">
    <button type="button" class="metro-accordion-trigger" data-metro-accordion aria-expanded="false">
      <span>Does it use the same font as Unswitch?</span>
      <span data-acc-icon>+</span>
    </button>
    <div hidden class="pb-5 text-sm text-[var(--ink-2)]">
      Yes. Inter Variable is bundled locally with full variable weights 100–900.
    </div>
  </div>
  <div class="metro-accordion-item">
    <button type="button" class="metro-accordion-trigger" data-metro-accordion aria-expanded="false">
      <span>Can I use these components in Plain HTML?</span>
      <span data-acc-icon>+</span>
    </button>
    <div hidden class="pb-5 text-sm text-[var(--ink-2)]">
      Yes. Every component maps directly to .metro-* CSS classes.
    </div>
  </div>
</div>`,
    props: [
      { name: 'items', type: 'AccordionItem[]', defaultVal: '[]', description: 'Array of question/answer items.' },
    ],
    renderPreview: () => (
      <div className="w-full max-w-lg">
        <Accordion
          items={[
            { id: 'a1', question: 'Does it use the same font as Unswitch?', answer: 'Yes. Inter Variable is bundled locally via @fontsource-variable/inter.' },
            { id: 'a2', question: 'Can I use these components in Plain HTML?', answer: 'Yes. Every component maps directly to .metro-* CSS classes.' },
          ]}
        />
      </div>
    ),
  },
  {
    id: 'toast',
    title: 'Toast',
    category: 'Components',
    description: 'Dark floating bottom notification toast paired with blurred-backdrop Modal dialog.',
    cli: 'node scripts/add.mjs toast',
    cssClasses: ['.metro-toast', '.metro-modal-backdrop', '.metro-modal'],
    reactCode: `import { Toast, Modal, Button } from './react';

<Button onClick={() => setMsg('Saved!')}>Show Toast</Button>
<Toast message={msg} />`,
    htmlCode: `<div class="flex flex-wrap gap-2.5">
  <button type="button" class="metro-btn metro-btn-primary" onclick="MetroUI.toast('Changes saved successfully.')">Show Toast</button>
  <button type="button" class="metro-btn metro-btn-secondary" data-open-modal="demo-modal">Open Modal</button>
</div>

<!-- Blurred Backdrop Modal -->
<div id="demo-modal" hidden class="metro-modal-backdrop" role="dialog" aria-modal="true">
  <div class="metro-modal p-5 space-y-4">
    <div class="flex items-start justify-between">
      <div>
        <h3 class="text-base font-semibold">Connections</h3>
        <p class="text-xs text-[var(--ink-3)]">Blurred backdrop modal</p>
      </div>
      <button type="button" class="metro-btn-icon !w-7 !h-7" data-close-modal>×</button>
    </div>
    <p class="text-sm text-[var(--ink-2)]">Press <kbd class="metro-kbd">Esc</kbd> or click outside to close.</p>
    <div class="flex justify-end gap-2">
      <button type="button" class="metro-btn metro-btn-secondary !py-1.5 !px-3 !text-xs" data-close-modal>Cancel</button>
      <button type="button" class="metro-btn metro-btn-primary !py-1.5 !px-3 !text-xs" data-close-modal onclick="MetroUI.toast('Saved.')">Save</button>
    </div>
  </div>
</div>`,
    props: [
      { name: 'message', type: 'string | null', defaultVal: 'null', description: 'Notification text.' },
    ],
    renderPreview: (onToast) => <ToastModalPreview onToast={onToast} />,
  },
  {
    id: 'badge',
    title: 'Badge & Kbd',
    category: 'Components',
    description: 'Compact rectangular status badges and keyboard shortcut hint chips.',
    cli: 'node scripts/add.mjs badge',
    cssClasses: ['.metro-badge', '.metro-badge-hot', '.metro-badge-ok', '.metro-kbd'],
    reactCode: `import { Badge, Kbd } from './react';

<div className="flex gap-2">
  <Badge variant="hot">Needs your OK</Badge>
  <Badge variant="ok">Approved</Badge>
  <Kbd>⌘ K</Kbd>
</div>`,
    htmlCode: `<div class="flex flex-wrap items-center gap-2">
  <span class="metro-badge metro-badge-hot">Needs your OK</span>
  <span class="metro-badge metro-badge-ok">Approved</span>
  <span class="metro-badge metro-badge-accent">Ask first</span>
  <span class="metro-badge metro-badge-warn">Draft</span>
  <span class="metro-badge metro-badge-bad">Blocked</span>
  <kbd class="metro-kbd">⌘ K</kbd>
</div>`,
    props: [
      { name: 'variant', type: "'hot' | 'accent' | 'ok' | 'warn' | 'bad' | 'neutral'", defaultVal: "'neutral'", description: 'Semantic badge tone.' },
    ],
    renderPreview: () => (
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="hot">Needs your OK</Badge>
        <Badge variant="ok">Approved</Badge>
        <Badge variant="accent">Ask first</Badge>
        <Badge variant="warn">Draft</Badge>
        <Badge variant="bad">Blocked</Badge>
        <Kbd>⌘ K</Kbd>
      </div>
    ),
  },
  {
    id: 'modal-popover',
    title: 'Modal & Popover',
    category: 'Components',
    description: 'Scroll-safe blurred-backdrop Modal dialog, confirmation dialog, and frosted glass Popover with outside-click & Esc dismissal.',
    cli: 'node scripts/add.mjs modal',
    cssClasses: ['.metro-modal-backdrop', '.metro-modal', '.metro-float'],
    reactCode: `import { Modal, Popover, Button, Input } from './react';

<Button onClick={() => setOpen(true)}>Open Modal</Button>
<Popover title="Quick Filter" trigger={<Button variant="secondary">Open Popover</Button>}>
  <Input placeholder="Search..." />
</Popover>

<Modal open={open} onClose={() => setOpen(false)} title="Project Settings">
  <p>Scrollable content with blurred backdrop.</p>
</Modal>`,
    htmlCode: `<!-- Triggers -->
<div class="flex flex-wrap items-center gap-3">
  <button type="button" class="metro-btn metro-btn-primary" data-open-modal="settings-modal">Open Modal</button>
  <button type="button" class="metro-btn metro-btn-danger" data-open-modal="confirm-modal">Confirm Dialog</button>

  <!-- Frosted Glass Popover (handled by metro-vanilla.js) -->
  <div class="relative inline-block" data-dropdown-wrap>
    <button type="button" class="metro-btn metro-btn-secondary" data-dropdown-trigger>Open Popover ▾</button>
    <div hidden data-dropdown-menu class="metro-float absolute left-0 mt-2 w-72 p-4 z-70 space-y-2.5">
      <div class="text-xs font-semibold uppercase tracking-wider text-[var(--ink-3)] border-b border-[var(--line)] pb-2">Quick Filter</div>
      <input type="text" class="metro-input !py-1.5 !text-xs" placeholder="e.g. Retail ERP" />
      <button type="button" class="metro-btn metro-btn-primary !py-1.5 !px-3 !text-xs w-full" onclick="MetroUI.toast('Popover filter applied.')">Apply filter</button>
    </div>
  </div>
</div>

<!-- Scroll-Safe Blurred Modal -->
<div id="settings-modal" hidden class="metro-modal-backdrop" role="dialog" aria-modal="true">
  <div class="metro-modal max-h-[88vh] flex flex-col">
    <div class="flex items-start justify-between gap-4 px-5 py-4 border-b border-[var(--line)] shrink-0">
      <div>
        <h3 class="text-base font-semibold">Project Settings</h3>
        <p class="text-xs text-[var(--ink-3)] mt-0.5">Scrollable modal with blurred backdrop</p>
      </div>
      <button type="button" class="metro-btn-icon !w-7 !h-7" data-close-modal>×</button>
    </div>
    <div class="p-5 overflow-y-auto metro-scroll flex-1 space-y-4 text-sm text-[var(--ink-2)]">
      <p>Modals keep the header and close button pinned while content scrolls smoothly.</p>
      <div class="flex justify-end gap-2 pt-3 border-t border-[var(--line)]">
        <button type="button" class="metro-btn metro-btn-secondary !py-1.5 !px-3 !text-xs" data-close-modal>Cancel</button>
        <button type="button" class="metro-btn metro-btn-primary !py-1.5 !px-3 !text-xs" data-close-modal onclick="MetroUI.toast('Settings saved.')">Save changes</button>
      </div>
    </div>
  </div>
</div>

<!-- Confirmation Modal -->
<div id="confirm-modal" hidden class="metro-modal-backdrop" role="dialog" aria-modal="true">
  <div class="metro-modal max-h-[88vh] flex flex-col">
    <div class="flex items-start justify-between gap-4 px-5 py-4 border-b border-[var(--line)] shrink-0">
      <div>
        <h3 class="text-base font-semibold">Delete record?</h3>
        <p class="text-xs text-[var(--ink-3)] mt-0.5">This action cannot be undone.</p>
      </div>
      <button type="button" class="metro-btn-icon !w-7 !h-7" data-close-modal>×</button>
    </div>
    <div class="p-5 space-y-4 text-sm text-[var(--ink-2)]">
      <p>Are you sure you want to permanently remove this draft from your workspace?</p>
      <div class="flex justify-end gap-2 pt-3 border-t border-[var(--line)]">
        <button type="button" class="metro-btn metro-btn-secondary !py-1.5 !px-3 !text-xs" data-close-modal>Keep it</button>
        <button type="button" class="metro-btn metro-btn-danger !py-1.5 !px-3 !text-xs" data-close-modal onclick="MetroUI.toast('Draft deleted.')">Delete</button>
      </div>
    </div>
  </div>
</div>`,
    props: [
      { name: 'open', type: 'boolean', defaultVal: 'false', description: 'Controls modal visibility.' },
      { name: 'onClose', type: '() => void', defaultVal: '—', description: 'Called on backdrop click, close button, or Esc.' },
      { name: 'align', type: "'left' | 'right'", defaultVal: "'left'", description: 'Horizontal alignment for Popover.' },
      { name: 'title', type: 'string', defaultVal: 'undefined', description: 'Optional Popover or Modal header title.' },
    ],
    renderPreview: (onToast) => <ModalPopoverPreview onToast={onToast} />,
  },
  {
    id: 'table',
    title: 'Table',
    category: 'Components',
    description: 'Clean Metro hairline data table with hover rows, status badges, rows-per-page selector, and interactive pagination.',
    cli: 'node scripts/add.mjs table',
    cssClasses: ['.metro-table-wrap', '.metro-table', '.metro-pagination', '.metro-page-btn'],
    reactCode: `import { DataTable, Badge } from './react';

const rows = [
  { id: 1, name: 'Maya Okafor', role: 'Design Lead', status: 'Active', updated: '2m ago' },
  { id: 2, name: 'Jonas Weber', role: 'Frontend Eng', status: 'Pending', updated: '18m ago' },
];

<DataTable
  data={rows}
  paginated
  pageSize={4}
  pageSizeOptions={[4, 6, 10]}
  columns={[
    { key: 'name', label: 'Member' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status', render: (r) => <Badge variant="ok">{r.status}</Badge> },
    { key: 'updated', label: 'Updated', align: 'right' },
  ]}
/>`,
    htmlCode: `<!-- Paginated Metro Data Table (auto-initialized by metro-vanilla.js) -->
<div class="metro-table-wrap metro-scroll" data-metro-table data-page-size="4">
  <table class="metro-table">
    <thead>
      <tr>
        <th>Member</th>
        <th>Role</th>
        <th>Status</th>
        <th style="text-align:right">Updated</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="font-medium">Maya Okafor</td><td class="text-[var(--ink-2)]">Design Lead</td><td><span class="metro-badge metro-badge-ok">Active</span></td><td style="text-align:right" class="text-xs text-[var(--ink-3)]">2m ago</td></tr>
      <tr><td class="font-medium">Jonas Weber</td><td class="text-[var(--ink-2)]">Frontend Eng</td><td><span class="metro-badge metro-badge-warn">Pending</span></td><td style="text-align:right" class="text-xs text-[var(--ink-3)]">18m ago</td></tr>
      <tr><td class="font-medium">Nadia Patel</td><td class="text-[var(--ink-2)]">Product Manager</td><td><span class="metro-badge metro-badge-ok">Active</span></td><td style="text-align:right" class="text-xs text-[var(--ink-3)]">1h ago</td></tr>
      <tr><td class="font-medium">David Chen</td><td class="text-[var(--ink-2)]">Systems Arch</td><td><span class="metro-badge metro-badge-ok">Active</span></td><td style="text-align:right" class="text-xs text-[var(--ink-3)]">3h ago</td></tr>
      <tr><td class="font-medium">Siti Rahma</td><td class="text-[var(--ink-2)]">QA Engineer</td><td><span class="metro-badge metro-badge-neutral">Paused</span></td><td style="text-align:right" class="text-xs text-[var(--ink-3)]">Yesterday</td></tr>
      <tr><td class="font-medium">Lucas Meyer</td><td class="text-[var(--ink-2)]">DevOps</td><td><span class="metro-badge metro-badge-ok">Active</span></td><td style="text-align:right" class="text-xs text-[var(--ink-3)]">Dec 26</td></tr>
      <tr><td class="font-medium">Amina Yusuf</td><td class="text-[var(--ink-2)]">UX Researcher</td><td><span class="metro-badge metro-badge-warn">Pending</span></td><td style="text-align:right" class="text-xs text-[var(--ink-3)]">Dec 25</td></tr>
      <tr><td class="font-medium">Tomoko Sato</td><td class="text-[var(--ink-2)]">Data Analyst</td><td><span class="metro-badge metro-badge-ok">Active</span></td><td style="text-align:right" class="text-xs text-[var(--ink-3)]">Dec 24</td></tr>
      <tr><td class="font-medium">Budi Santoso</td><td class="text-[var(--ink-2)]">Backend Eng</td><td><span class="metro-badge metro-badge-neutral">Paused</span></td><td style="text-align:right" class="text-xs text-[var(--ink-3)]">Dec 23</td></tr>
      <tr><td class="font-medium">Clara Silva</td><td class="text-[var(--ink-2)]">Brand Designer</td><td><span class="metro-badge metro-badge-ok">Active</span></td><td style="text-align:right" class="text-xs text-[var(--ink-3)]">Dec 22</td></tr>
    </tbody>
  </table>

  <!-- Pagination Footer -->
  <div class="metro-pagination">
    <div class="flex items-center gap-3">
      <span data-page-info class="tabular-nums">Showing 1–4 of 10</span>
      <select class="metro-select !w-auto !py-1 !pl-2 !pr-7 !text-xs" data-page-size aria-label="Rows per page">
        <option value="4" selected>4 / page</option>
        <option value="6">6 / page</option>
        <option value="10">10 / page</option>
      </select>
    </div>
    <div class="flex items-center gap-1">
      <button type="button" class="metro-page-btn" data-page-prev aria-label="Previous page">‹</button>
      <div class="flex items-center gap-1" data-page-nums></div>
      <button type="button" class="metro-page-btn" data-page-next aria-label="Next page">›</button>
    </div>
  </div>
</div>`,
    props: [
      { name: 'columns', type: 'TableColumn<T>[]', defaultVal: '[]', description: 'Column definitions with key, label, align, and optional render function.' },
      { name: 'data', type: 'T[]', defaultVal: '[]', description: 'Array of row objects with unique id.' },
      { name: 'paginated', type: 'boolean', defaultVal: 'false', description: 'Enables bottom pagination controls.' },
      { name: 'pageSize', type: 'number', defaultVal: '5', description: 'Initial number of rows per page.' },
      { name: 'pageSizeOptions', type: 'number[]', defaultVal: '[5, 10, 20]', description: 'Options shown in the rows-per-page selector.' },
    ],
    renderPreview: () => <TablePreview />,
  },
  {
    id: 'win8-tilt-tile',
    title: 'Win8 Tilt Tile',
    category: 'Components',
    description: 'Pointer-reactive Windows 8 Start Menu 3D tilt tile with radial cursor glare sheen and corner-aware deep press.',
    cli: 'node scripts/add.mjs win8-tilt-tile',
    cssClasses: ['.metro-tile'],
    reactCode: `import { Win8TiltTile } from './react';

<div className="grid sm:grid-cols-2 gap-4 w-full max-w-2xl">
  <Win8TiltTile variant="accent" className="min-h-[160px] p-5">
    <span className="text-xs uppercase tracking-wider text-white/80">Marketplace</span>
    <h3 className="text-2xl font-light">Multi-Vendor Web</h3>
    <span className="text-xs font-semibold">Hover &amp; press any corner →</span>
  </Win8TiltTile>
  <Win8TiltTile variant="deep" className="min-h-[160px] p-5">
    <span className="text-xs uppercase tracking-wider text-white/75">ERP</span>
    <h3 className="text-2xl font-light">Finance &amp; Ledger</h3>
    <span className="text-xs font-semibold">3D corner tilt active →</span>
  </Win8TiltTile>
</div>`,
    htmlCode: `<!-- Pointer-reactive 3D Tilt Tiles (auto-initialized by metro-vanilla.js) -->
<div class="grid sm:grid-cols-2 gap-4 max-w-2xl">
  <div class="metro-tile metro-tile-accent min-h-[160px] p-5 cursor-pointer" data-win8-tilt>
    <span class="text-xs uppercase tracking-wider text-white/80">Marketplace</span>
    <h3 class="text-2xl font-light">Multi-Vendor Web</h3>
    <span class="text-xs font-semibold">Hover &amp; press any corner →</span>
  </div>
  <div class="metro-tile metro-tile-deep min-h-[160px] p-5 cursor-pointer" data-win8-tilt>
    <span class="text-xs uppercase tracking-wider text-white/75">ERP</span>
    <h3 class="text-2xl font-light">Finance &amp; Ledger</h3>
    <span class="text-xs font-semibold">3D corner tilt active →</span>
  </div>
</div>`,
    props: [
      { name: 'variant', type: "'accent' | 'deep' | 'hot' | 'surface' | 'glass'", defaultVal: "'accent'", description: 'Tile fill variant.' },
      { name: 'onClick', type: '() => void', defaultVal: 'undefined', description: 'Triggered on click or Enter/Space.' },
    ],
    renderPreview: (onToast) => (
      <div className="grid sm:grid-cols-2 gap-4 w-full max-w-2xl text-left">
        <Win8TiltTile variant="accent" className="min-h-[160px] p-5" onClick={() => onToast('Opened Marketplace tile.')}>
          <span className="text-xs uppercase tracking-wider text-white/80 font-semibold">Marketplace</span>
          <h3 className="text-2xl font-light tracking-tight">Multi-Vendor Web</h3>
          <span className="text-xs font-semibold">Hover &amp; press any corner →</span>
        </Win8TiltTile>
        <Win8TiltTile variant="deep" className="min-h-[160px] p-5" onClick={() => onToast('Opened ERP tile.')}>
          <span className="text-xs uppercase tracking-wider text-white/75 font-semibold">ERP</span>
          <h3 className="text-2xl font-light tracking-tight">Finance &amp; Ledger</h3>
          <span className="text-xs font-semibold">3D corner tilt active →</span>
        </Win8TiltTile>
      </div>
    ),
  },
  {
    id: 'flip-tile',
    title: 'Flip Tile (3D)',
    category: 'Components',
    description: 'Zero-flicker Windows 8 Start Menu 3D rotateX dual-face flipping tile with staggered auto-flip delays and instant hover flip.',
    cli: 'node scripts/add.mjs tile',
    cssClasses: ['.metro-flip', '.metro-flip-inner', '.metro-flip-face', '.metro-flip-back', '.metro-flip-auto'],
    reactCode: `<div className="w-64 h-40 metro-flip metro-flip-auto metro-flip-delay-1">
  <div className="metro-flip-inner">
    <div className="metro-flip-face metro-tile metro-tile-accent !p-5">
      <span className="text-xs text-white/80">Track Record</span>
      <span className="text-4xl font-extralight">3+ yrs</span>
    </div>
    <div className="metro-flip-face metro-flip-back metro-tile metro-tile-accent !p-5">
      <span className="text-xs text-white/80">Core Domains</span>
      <span className="text-sm font-medium">Marketplace · ERP · AI-Native</span>
    </div>
  </div>
</div>`,
    htmlCode: `<div class="grid sm:grid-cols-2 gap-4 w-full max-w-lg">
  <div class="h-40 metro-flip metro-flip-auto metro-flip-delay-1">
    <div class="metro-flip-inner">
      <div class="metro-flip-face metro-tile metro-tile-accent !p-5">
        <span class="text-xs text-white/80">Track Record</span>
        <span class="text-4xl font-extralight">3+ yrs</span>
      </div>
      <div class="metro-flip-face metro-flip-back metro-tile metro-tile-accent !p-5">
        <span class="text-xs uppercase tracking-wider text-white/80 font-semibold">Core Domains</span>
        <span class="text-sm font-medium">Marketplace · ERP · AI-Native</span>
      </div>
    </div>
  </div>
  <div class="h-40 metro-flip metro-flip-auto metro-flip-delay-2">
    <div class="metro-flip-inner">
      <div class="metro-flip-face metro-tile metro-tile-deep !p-5">
        <span class="text-lg font-medium">Retail &amp; Finance</span>
        <span class="text-xs text-white/80">ERP &amp; double-entry ledger</span>
      </div>
      <div class="metro-flip-face metro-flip-back metro-tile metro-tile-deep !p-5">
        <span class="text-xs uppercase tracking-wider text-white/65 font-semibold">Impact</span>
        <span class="text-xs text-white/90">Zero overselling · Audit-ready</span>
      </div>
    </div>
  </div>
</div>`,
    renderPreview: () => (
      <div className="grid sm:grid-cols-2 gap-4 w-full max-w-lg text-left">
        <div className="h-40 metro-flip metro-flip-auto metro-flip-delay-1">
          <div className="metro-flip-inner">
            <div className="metro-flip-face metro-tile metro-tile-accent !p-5">
              <span className="text-xs text-white/80">Track Record</span>
              <span className="text-4xl font-extralight">3+ yrs</span>
            </div>
            <div className="metro-flip-face metro-flip-back metro-tile metro-tile-accent !p-5">
              <span className="text-xs uppercase tracking-wider text-white/80 font-semibold">Core Domains</span>
              <span className="text-sm font-medium">Marketplace · ERP · AI-Native</span>
            </div>
          </div>
        </div>
        <div className="h-40 metro-flip metro-flip-auto metro-flip-delay-2">
          <div className="metro-flip-inner">
            <div className="metro-flip-face metro-tile metro-tile-deep !p-5">
              <span className="text-lg font-medium">Retail &amp; Finance</span>
              <span className="text-xs text-white/80">ERP &amp; double-entry ledger</span>
            </div>
            <div className="metro-flip-face metro-flip-back metro-tile metro-tile-deep !p-5">
              <span className="text-xs uppercase tracking-wider text-white/65 font-semibold">Impact</span>
              <span className="text-xs text-white/90">Zero overselling · Audit-ready</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'marquee',
    title: 'Marquee',
    category: 'Components',
    description: 'Smooth infinite horizontal Metro marquee track with edge fade masks and automatic pause-on-hover.',
    cli: 'node scripts/add.mjs card',
    cssClasses: ['.metro-marquee', '.metro-marquee-track'],
    reactCode: `<div className="metro-marquee py-1">
  <div className="metro-marquee-track">
    {items.concat(items).map((label, i) => (
      <Card key={i} className="w-56 shrink-0 p-4">
        <div className="font-medium">{label}</div>
      </Card>
    ))}
  </div>
</div>`,
    htmlCode: `<div class="metro-marquee py-1">
  <div class="metro-marquee-track">
    <div class="metro-card w-56 shrink-0 p-4"><div class="text-xs text-[var(--ink-3)] uppercase font-semibold">Frontend</div><div class="font-medium mt-1">Next.js / React</div></div>
    <div class="metro-card w-56 shrink-0 p-4"><div class="text-xs text-[var(--ink-3)] uppercase font-semibold">Backend</div><div class="font-medium mt-1">Node.js &amp; PostgreSQL</div></div>
    <div class="metro-card w-56 shrink-0 p-4"><div class="text-xs text-[var(--ink-3)] uppercase font-semibold">Domain</div><div class="font-medium mt-1">Double-Entry Ledger</div></div>
    <div class="metro-card w-56 shrink-0 p-4"><div class="text-xs text-[var(--ink-3)] uppercase font-semibold">AI</div><div class="font-medium mt-1">Agentic Coding</div></div>
    <!-- Duplicate items for seamless loop -->
    <div class="metro-card w-56 shrink-0 p-4"><div class="text-xs text-[var(--ink-3)] uppercase font-semibold">Frontend</div><div class="font-medium mt-1">Next.js / React</div></div>
    <div class="metro-card w-56 shrink-0 p-4"><div class="text-xs text-[var(--ink-3)] uppercase font-semibold">Backend</div><div class="font-medium mt-1">Node.js &amp; PostgreSQL</div></div>
    <div class="metro-card w-56 shrink-0 p-4"><div class="text-xs text-[var(--ink-3)] uppercase font-semibold">Domain</div><div class="font-medium mt-1">Double-Entry Ledger</div></div>
    <div class="metro-card w-56 shrink-0 p-4"><div class="text-xs text-[var(--ink-3)] uppercase font-semibold">AI</div><div class="font-medium mt-1">Agentic Coding</div></div>
  </div>
</div>`,
    renderPreview: () => (
      <div className="metro-marquee py-1 w-full text-left">
        <div className="metro-marquee-track">
          {[0, 1].flatMap((dup) =>
            [
              ['Frontend', 'Next.js / React'],
              ['Backend', 'Node.js & PostgreSQL'],
              ['Domain', 'Double-Entry Ledger'],
              ['AI-Native', 'Agentic Coding'],
            ].map(([cat, name]) => (
              <Card key={`${dup}-${name}`} className="w-56 shrink-0 p-4">
                <div className="text-[0.68rem] text-[var(--ink-3)] uppercase font-semibold">{cat}</div>
                <div className="text-sm font-medium mt-1">{name}</div>
              </Card>
            ))
          )}
        </div>
      </div>
    ),
  },
  // ---------- BLOCKS ----------
  {
    id: 'workflow-pipeline',
    title: 'AI Workflow Pipeline',
    category: 'Blocks',
    description: 'Interactive animated SVG motion graphic illustrating data & agentic coding flow with glowing light packets and clickable route nodes.',
    cli: 'node scripts/add.mjs workflow-pipeline',
    cssClasses: ['.metro-flow-dash', '.metro-tile', '.metro-card'],
    reactCode: `import { WorkflowPipeline } from './templates/WorkflowPipeline';

<WorkflowPipeline />`,
    htmlCode: `<div class="metro-card p-6 relative overflow-hidden">
  <div class="metro-eyebrow mb-1">Domain-Driven · Agentic Workflow</div>
  <h3 class="text-2xl font-light mb-4">From Business Needs to Working Systems</h3>
  <svg viewBox="0 0 800 180" class="w-full h-auto block">
    <g stroke="var(--line-strong)" stroke-width="2" fill="none" opacity="0.55">
      <path d="M 165 55 C 215 55, 225 90, 275 90" />
      <path d="M 165 125 C 215 125, 225 90, 275 90" />
      <path d="M 425 90 L 490 90" />
      <path d="M 620 90 L 700 90" />
    </g>
    <g stroke="var(--accent)" stroke-width="2.5" fill="none" stroke-dasharray="8 10" class="metro-flow-dash">
      <path d="M 165 55 C 215 55, 225 90, 275 90" />
      <path d="M 165 125 C 215 125, 225 90, 275 90" />
      <path d="M 425 90 L 490 90" />
      <path d="M 620 90 L 700 90" />
    </g>
    <circle r="4" fill="var(--accent)"><animateMotion dur="2.4s" repeatCount="indefinite" path="M 165 55 C 215 55, 225 90, 275 90" /></circle>
    <circle r="4" fill="var(--tile-hot)"><animateMotion dur="1.8s" repeatCount="indefinite" path="M 425 90 L 490 90" /></circle>
    <circle r="4" fill="var(--ok)"><animateMotion dur="2s" repeatCount="indefinite" path="M 620 90 L 700 90" /></circle>
  </svg>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 text-xs">
    <div class="metro-card p-3"><strong>Business Needs</strong><div class="text-[var(--ink-3)]">User &amp; Operations</div></div>
    <div class="metro-tile metro-tile-accent p-3"><strong>Agentic Coding</strong><div class="text-white/80">Plan, code &amp; iterate</div></div>
    <div class="metro-tile metro-tile-deep p-3"><strong>Review &amp; QA</strong><div class="text-white/80">Verified build</div></div>
    <div class="metro-card p-3 border-[var(--ok)] text-[var(--ok)]"><strong>Faster Ship</strong><div>Production ready</div></div>
  </div>
</div>`,
    renderPreview: () => (
      <div className="w-full text-left">
        <WorkflowPipeline />
      </div>
    ),
  },
  {
    id: 'start-screen',
    title: 'Windows 8 Start Screen',
    category: 'Blocks',
    description: 'Authentic animated Metro Start screen with staggered tile cascade, 3D tilt press, hover peek mail tile, live waveform, and replay button.',
    cli: 'node scripts/add.mjs start-screen',
    cssClasses: ['.metro-tile', '.metro-animate-tile', '.metro-tile-peek'],
    reactCode: `import { WindowsStartScreenBlock } from './templates/MetroBlocks';

<WindowsStartScreenBlock onToast={(msg) => console.log(msg)} />`,
    htmlCode: `<div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 auto-rows-[118px]">
  <div class="metro-tile metro-tile-accent col-span-2 row-span-2 p-5 metro-animate-tile">
    <span class="text-xs text-white/85">Morning brief</span>
    <div class="text-2xl font-light">Beta shifts to March 9</div>
    <span class="text-xs font-semibold">▶ 2:14</span>
  </div>
  <div class="metro-tile metro-tile-deep col-span-2 row-span-1 metro-animate-tile metro-tile-peek metro-tile-live-peek">
    <div class="metro-tile-peek-inner">
      <div class="metro-tile-peek-face">
        <span class="text-3xl font-light leading-none">4</span>
        <span class="text-xs text-white/85">Mail · Hover to peek ↑</span>
      </div>
      <div class="metro-tile-peek-face metro-tile-peek-face-back justify-center gap-1">
        <div class="text-[0.7rem] uppercase tracking-wider text-white/65 font-semibold">Latest message</div>
        <div class="text-sm font-semibold">Maya Okafor</div>
        <div class="text-xs text-white/80 truncate">Re: Beta launch checklist ready...</div>
      </div>
    </div>
  </div>
  <div class="metro-tile metro-tile-glass col-span-1 row-span-1 p-4 metro-animate-tile">
    <span class="text-2xl font-light">29°</span>
    <span class="text-xs text-[var(--ink-2)]">Jakarta</span>
  </div>
  <div class="metro-tile metro-tile-surface col-span-1 row-span-1 p-4 metro-animate-tile">
    <span class="text-2xl font-light">6</span>
    <span class="text-xs text-[var(--ink-2)]">Tasks today</span>
  </div>
  <div class="metro-tile metro-tile-hot col-span-2 row-span-1 !flex-row items-center justify-between p-4 metro-animate-tile">
    <div>
      <div class="text-[0.7rem] uppercase tracking-wider text-white/80 font-semibold">Waiting for you</div>
      <div class="text-base font-semibold">2 draft approvals</div>
    </div>
    <span>→</span>
  </div>
</div>`,
    renderPreview: (onToast) => (
      <div className="w-full text-left">
        <WindowsStartScreenBlock onToast={onToast} />
      </div>
    ),
  },
  {
    id: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    category: 'Blocks',
    description: 'Modern Metro KPI dashboard combining live tiles, timeframe tabs, bar chart, export dropdown, switch, and scrollable activity feed.',
    cli: 'node scripts/add.mjs analytics-dashboard',
    cssClasses: ['.metro-tile', '.metro-card', '.metro-scroll-area'],
    reactCode: `import { AnalyticsDashboardBlock } from './templates/MetroBlocks';

<AnalyticsDashboardBlock onToast={(msg) => console.log(msg)} />`,
    htmlCode: `<div class="metro-card p-5 sm:p-6 space-y-5 bg-[var(--bg)]">
  <!-- Header with Live Sync Switch & Right-Aligned Export Dropdown -->
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <div class="metro-eyebrow">Live Workspace</div>
      <h3 class="text-2xl font-light tracking-tight">Analytics Dashboard</h3>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <label class="inline-flex items-center gap-2.5 cursor-pointer">
        <button type="button" role="switch" aria-checked="true" data-checked="true" class="metro-switch">
          <span class="metro-switch-thumb"></span>
        </button>
        <span class="text-sm font-medium">Live sync</span>
      </label>
      <div class="relative inline-block" data-dropdown-wrap>
        <button type="button" data-dropdown-trigger class="metro-btn metro-btn-secondary">Export ▾</button>
        <div hidden data-dropdown-menu class="metro-dropdown absolute right-0 mt-2" role="menu">
          <button type="button" class="metro-dropdown-item" onclick="MetroUI.toast('Exported analytics.csv')">Export CSV</button>
          <button type="button" class="metro-dropdown-item" onclick="MetroUI.toast('Exported report.pdf')">Export PDF</button>
          <button type="button" class="metro-dropdown-item" onclick="MetroUI.toast('Copied metrics JSON')">Copy JSON</button>
        </div>
      </div>
    </div>
  </div>

  <!-- 4 KPI Live Tiles -->
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
    <div class="metro-tile metro-tile-accent p-4 min-h-[116px] metro-animate-tile">
      <div class="flex justify-between"><span class="text-xs opacity-80">Revenue</span><span class="metro-badge metro-badge-ok">+18%</span></div>
      <div class="text-3xl font-light">$48.2K</div>
    </div>
    <div class="metro-tile metro-tile-deep p-4 min-h-[116px] metro-animate-tile">
      <div class="flex justify-between"><span class="text-xs opacity-80">Active Users</span><span class="metro-badge metro-badge-ok">+9.4%</span></div>
      <div class="text-3xl font-light">12,480</div>
    </div>
    <div class="metro-tile metro-tile-surface p-4 min-h-[116px] metro-animate-tile">
      <div class="flex justify-between"><span class="text-xs opacity-80">Conversion</span><span class="metro-badge metro-badge-accent">+0.8%</span></div>
      <div class="text-3xl font-light">4.62%</div>
    </div>
    <div class="metro-tile metro-tile-glass p-4 min-h-[116px] metro-animate-tile">
      <div class="flex justify-between"><span class="text-xs opacity-80">Avg. Latency</span><span class="metro-badge metro-badge-neutral">Optimal</span></div>
      <div class="text-3xl font-light">42ms</div>
    </div>
  </div>

  <!-- Traffic Bar Chart & Recent Activity -->
  <div class="grid lg:grid-cols-12 gap-4">
    <div class="metro-card lg:col-span-7 p-5 space-y-4">
      <div class="flex items-center justify-between gap-2">
        <span class="text-sm font-semibold">Traffic Overview</span>
        <div class="metro-tabs !border-b-0" role="tablist">
          <button type="button" class="metro-tab !text-xs !py-1" aria-selected="true">7D</button>
          <button type="button" class="metro-tab !text-xs !py-1" aria-selected="false">30D</button>
          <button type="button" class="metro-tab !text-xs !py-1" aria-selected="false">90D</button>
        </div>
      </div>
      <div class="flex items-end gap-3 h-40 pt-4 border-b border-[var(--line)]">
        <div class="flex-1 rounded-t-[2px]" style="height:42%;background:var(--accent-line)"></div>
        <div class="flex-1 rounded-t-[2px]" style="height:68%;background:var(--accent-line)"></div>
        <div class="flex-1 rounded-t-[2px]" style="height:54%;background:var(--accent-line)"></div>
        <div class="flex-1 rounded-t-[2px]" style="height:86%;background:var(--accent-line)"></div>
        <div class="flex-1 rounded-t-[2px]" style="height:72%;background:var(--accent-line)"></div>
        <div class="flex-1 rounded-t-[2px]" style="height:94%;background:var(--accent-line)"></div>
        <div class="flex-1 rounded-t-[2px]" style="height:65%;background:var(--accent)"></div>
      </div>
      <div class="flex justify-between text-[0.7rem] text-[var(--ink-3)] font-mono">
        <span class="flex-1 text-center">Mon</span><span class="flex-1 text-center">Tue</span>
        <span class="flex-1 text-center">Wed</span><span class="flex-1 text-center">Thu</span>
        <span class="flex-1 text-center">Fri</span><span class="flex-1 text-center">Sat</span>
        <span class="flex-1 text-center">Sun</span>
      </div>
    </div>

    <div class="metro-card lg:col-span-5 p-5 space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-sm font-semibold">Recent Activity</span>
        <span class="metro-badge metro-badge-accent">Live</span>
      </div>
      <div class="divide-y divide-[var(--line)]">
        <div class="py-3 flex items-center gap-3 first:pt-1">
          <span class="metro-avatar w-8 h-8 text-xs">MO</span>
          <div class="min-w-0 flex-1">
            <div class="text-sm font-semibold truncate">Maya Okafor</div>
            <div class="text-xs text-[var(--ink-2)] truncate">Approved launch email draft</div>
          </div>
          <span class="text-[0.7rem] text-[var(--ink-3)] shrink-0">2m ago</span>
        </div>
        <div class="py-3 flex items-center gap-3">
          <span class="metro-avatar w-8 h-8 text-xs">JW</span>
          <div class="min-w-0 flex-1">
            <div class="text-sm font-semibold truncate">Jonas Weber</div>
            <div class="text-xs text-[var(--ink-2)] truncate">Updated Flat 3D bevel tokens</div>
          </div>
          <span class="text-[0.7rem] text-[var(--ink-3)] shrink-0">18m ago</span>
        </div>
        <div class="py-3 flex items-center gap-3">
          <span class="metro-avatar w-8 h-8 text-xs">NP</span>
          <div class="min-w-0 flex-1">
            <div class="text-sm font-semibold truncate">Nadia Patel</div>
            <div class="text-xs text-[var(--ink-2)] truncate">Exported Q1 design deck</div>
          </div>
          <span class="text-[0.7rem] text-[var(--ink-3)] shrink-0">1h ago</span>
        </div>
        <div class="py-3 flex items-center gap-3 last:pb-1">
          <span class="metro-avatar w-8 h-8 text-xs">DC</span>
          <div class="min-w-0 flex-1">
            <div class="text-sm font-semibold truncate">David Chen</div>
            <div class="text-xs text-[var(--ink-2)] truncate">Switched palette to Teal</div>
          </div>
          <span class="text-[0.7rem] text-[var(--ink-3)] shrink-0">3h ago</span>
        </div>
      </div>
    </div>
  </div>
</div>`,
    renderPreview: (onToast) => (
      <div className="w-full text-left">
        <AnalyticsDashboardBlock onToast={onToast} />
      </div>
    ),
  },
  {
    id: 'settings-panel',
    title: 'Settings & Control Center',
    category: 'Blocks',
    description: 'Two-column Metro settings panel with real-time glass blur & opacity sliders, permission selectors, checkboxes, switches, and loading save button.',
    cli: 'node scripts/add.mjs settings-panel',
    cssClasses: ['.metro-card', '.metro-nav-row', '.metro-slider'],
    reactCode: `import { SettingsPanelBlock } from './templates/MetroBlocks';

<SettingsPanelBlock onToast={(msg) => console.log(msg)} />`,
    htmlCode: `<div class="metro-card overflow-hidden grid md:grid-cols-12 min-h-[380px]">
  <!-- Left Control Center Sidebar -->
  <aside class="md:col-span-4 border-b md:border-b-0 md:border-r border-[var(--line)] bg-[var(--surface)] p-4 space-y-1">
    <div class="metro-eyebrow px-2.5 mb-2">Control Center</div>
    <button type="button" class="metro-nav-row" data-active="true" data-metro-group="cfg" data-metro-tab="display">
      <span>Display &amp; Glass</span>
    </button>
    <button type="button" class="metro-nav-row" data-metro-group="cfg" data-metro-tab="privacy">
      <span>Privacy &amp; Approvals</span>
    </button>
  </aside>

  <!-- Right Panel Content -->
  <div class="md:col-span-8 p-5 sm:p-6 bg-[var(--bg)] flex flex-col justify-between gap-6">
    <!-- Tab 1: Display & Glass -->
    <div data-metro-panel-group="cfg" data-metro-panel="display" class="space-y-5">
      <div>
        <h3 class="text-xl font-light text-[var(--ink)]">Display &amp; Glass</h3>
        <p class="text-xs text-[var(--ink-3)] mt-0.5">Tune frosted blur strength and surface opacity in real time.</p>
      </div>
      <div class="space-y-2">
        <div class="flex justify-between text-xs font-medium"><span>Backdrop blur</span><span id="cfg-blur" class="font-mono text-[var(--ink-3)]">18px</span></div>
        <input type="range" class="metro-slider" min="0" max="32" value="18" data-slider-target="cfg-blur" data-slider-unit="px" />
      </div>
      <div class="space-y-2">
        <div class="flex justify-between text-xs font-medium"><span>Glass surface opacity</span><span id="cfg-op" class="font-mono text-[var(--ink-3)]">60%</span></div>
        <input type="range" class="metro-slider" min="20" max="100" value="60" data-slider-target="cfg-op" data-slider-unit="%" />
      </div>
      <div class="relative overflow-hidden rounded-[var(--r-page)] border border-[var(--line)] p-4">
        <div class="pointer-events-none absolute -top-6 left-10 w-36 h-36 rounded-full opacity-55 blur-xl" style="background:var(--accent)"></div>
        <div class="relative z-10 p-3 rounded-[var(--r-page)] border border-[var(--line)] metro-glass text-xs font-medium">
          Live glass preview · blur(18px) · opacity 60%
        </div>
      </div>
    </div>

    <!-- Tab 2: Privacy & Approvals -->
    <div data-metro-panel-group="cfg" data-metro-panel="privacy" hidden class="space-y-4">
      <div>
        <h3 class="text-xl font-light text-[var(--ink)]">Privacy &amp; Approvals</h3>
        <p class="text-xs text-[var(--ink-3)] mt-0.5">Control default rules for connected apps and outgoing drafts.</p>
      </div>
      <div class="space-y-1.5">
        <label class="text-xs font-semibold">Workspace owner email</label>
        <input type="email" class="metro-input" value="sbfatur@gmail.com" />
      </div>
      <div class="space-y-1.5">
        <label class="text-xs font-semibold">Default permission mode</label>
        <select class="metro-select">
          <option selected>Ask first</option>
          <option>Read only</option>
          <option>Read and write</option>
        </select>
      </div>
      <div class="flex flex-col gap-2.5 pt-1">
        <label class="inline-flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" class="metro-checkbox" checked />
          <span>Require approval before sending emails</span>
        </label>
        <label class="inline-flex items-center gap-2.5 cursor-pointer">
          <button type="button" role="switch" aria-checked="true" data-checked="true" class="metro-switch">
            <span class="metro-switch-thumb"></span>
          </button>
          <span class="text-sm font-medium">Auto-save drafts locally</span>
        </label>
      </div>
    </div>

    <div class="flex justify-end gap-2 pt-3 border-t border-[var(--line)]">
      <button type="button" class="metro-btn metro-btn-secondary !py-1.5 !px-3 !text-xs" onclick="MetroUI.toast('Changes discarded.')">Reset</button>
      <button type="button" class="metro-btn metro-btn-primary !py-1.5 !px-3 !text-xs" onclick="MetroUI.toast('Settings saved to local workspace.')">Save changes</button>
    </div>
  </div>
</div>`,
    renderPreview: (onToast) => (
      <div className="w-full text-left">
        <SettingsPanelBlock onToast={onToast} />
      </div>
    ),
  },
  {
    id: 'catchup-demo',
    title: 'Catchup Approvals Workspace',
    category: 'Blocks',
    description: 'Full interactive Unswitch-inspired workspace with sidebar, approval cards, document preview, and floating glass composer.',
    cli: 'node scripts/add.mjs catchup-demo',
    cssClasses: ['.metro-card', '.metro-approval-card', '.metro-float'],
    reactCode: `import { CatchupDemo } from './templates/CatchupDemo';

<CatchupDemo onToast={(msg) => console.log(msg)} />`,
    htmlCode: `<div class="metro-card overflow-hidden">
  <div class="bg-[#10213c] text-[#d8e3f5] text-[0.72rem] font-medium text-center py-1.5">
    Fictional data · Simulated actions
  </div>

  <div class="flex min-h-[560px] relative bg-[var(--bg)]">
    <!-- Left Sidebar -->
    <aside class="hidden lg:flex w-60 shrink-0 flex-col border-r border-[var(--line)] bg-[var(--surface)] p-3 gap-2">
      <div class="font-semibold text-sm px-1 py-1">Metro App</div>
      <button type="button" data-open-modal="search-modal"
        class="w-full flex items-center justify-between px-3 py-2 rounded-[var(--r-page)] bg-[var(--sunken)]/70 border border-[var(--line)] text-sm text-[var(--ink-3)]">
        <span>Search</span><kbd class="metro-kbd">Ctrl K</kbd>
      </button>
      <button type="button" class="w-full flex items-center justify-between px-3 py-2.5 rounded-[var(--r-page)] bg-[var(--tile-hot)] text-white text-sm font-semibold">
        <span>2 waiting for you</span><span>→</span>
      </button>
      <nav class="flex flex-col gap-0.5 mt-1 text-sm">
        <button type="button" class="metro-nav-row"><span>Start</span></button>
        <div class="metro-eyebrow px-2.5 pt-3 pb-1">Projects</div>
        <button type="button" class="metro-nav-row"><span>Launch</span></button>
        <button type="button" class="metro-nav-row"><span>Inbox podcast</span></button>
        <div class="metro-eyebrow px-2.5 pt-3 pb-1">Scheduled</div>
        <button type="button" class="metro-nav-row"><span>Scheduled tasks</span><span class="metro-badge metro-badge-neutral !py-0.5 !px-1.5 !text-[0.68rem]">2</span></button>
      </nav>
    </aside>

    <!-- Main Workspace -->
    <div class="flex-1 flex flex-col min-w-0 relative">
      <div class="px-5 border-b border-[var(--line)] bg-[var(--surface)]/80">
        <div class="metro-tabs !border-b-0" role="tablist">
          <button type="button" class="metro-tab" aria-selected="false">start</button>
          <button type="button" class="metro-tab" aria-selected="false">brief</button>
          <button type="button" class="metro-tab" aria-selected="false">podcast</button>
          <button type="button" class="metro-tab" aria-selected="true">approvals <span class="ml-1 text-xs text-[var(--ink-3)]">2</span></button>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto metro-scroll p-5 pb-24 space-y-4">
        <div class="flex justify-end">
          <div class="bg-[var(--accent)] text-white text-sm font-medium px-4 py-2.5 rounded-[var(--r-page)] max-w-md">
            Find important emails and prepare replies for my approval.
          </div>
        </div>

        <div class="space-y-2">
          <div class="metro-card px-3.5 py-2.5 flex items-center justify-between text-sm">
            <span><strong>Gmail</strong> · Triaged 14 overnight emails</span>
            <span class="text-[var(--ok)]">✓</span>
          </div>
          <div class="metro-card px-3.5 py-2.5 flex items-center justify-between text-sm">
            <span><strong>Drafts</strong> · Prepared 2 concise replies (Ask first)</span>
            <span class="text-[var(--ok)]">✓</span>
          </div>
        </div>

        <!-- Approval Card 1 -->
        <div class="metro-approval-card p-5" data-status="pending">
          <div class="flex items-start justify-between gap-2 mb-3">
            <div><h4 class="font-semibold">Send email</h4><p class="text-xs text-[var(--ink-3)]">From you@example.com · Ask first</p></div>
            <span class="metro-badge metro-badge-hot" data-approval-badge>Needs your OK</span>
          </div>
          <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs mb-3">
            <dt class="text-[var(--ink-3)] font-medium">To</dt><dd>maya.patel@northwind.example</dd>
            <dt class="text-[var(--ink-3)] font-medium">Subject</dt><dd>Re: Beta timeline shift to March 9</dd>
          </dl>
          <div class="rounded-[var(--r-page)] bg-[var(--sunken)] border border-[var(--line)] p-3 text-sm mb-4">
            Hi Maya — confirming we've moved the beta launch target to March 9 so the onboarding checklist finishes cleanly.
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" class="metro-btn metro-btn-primary !py-1.5 !px-3 !text-xs" data-approval-action="approve">Send</button>
            <button type="button" class="metro-btn metro-btn-secondary !py-1.5 !px-3 !text-xs" data-approval-action="hold">Ask for changes</button>
            <button type="button" class="metro-btn metro-btn-ghost !py-1.5 !px-3 !text-xs" data-approval-action="reject">Don't send</button>
          </div>
        </div>

        <!-- Approval Card 2 -->
        <div class="metro-approval-card p-5" data-status="pending">
          <div class="flex items-start justify-between gap-2 mb-3">
            <div><h4 class="font-semibold">Send email</h4><p class="text-xs text-[var(--ink-3)]">From you@example.com · Ask first</p></div>
            <span class="metro-badge metro-badge-hot" data-approval-badge>Needs your OK</span>
          </div>
          <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs mb-3">
            <dt class="text-[var(--ink-3)] font-medium">To</dt><dd>david.chen@acme.example</dd>
            <dt class="text-[var(--ink-3)] font-medium">Subject</dt><dd>Re: Q1 design review notes</dd>
          </dl>
          <div class="rounded-[var(--r-page)] bg-[var(--sunken)] border border-[var(--line)] p-3 text-sm mb-4">
            Thanks David! Attached are the two open questions on Flat 3D tile contrast in dark mode.
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" class="metro-btn metro-btn-primary !py-1.5 !px-3 !text-xs" data-approval-action="approve">Send</button>
            <button type="button" class="metro-btn metro-btn-secondary !py-1.5 !px-3 !text-xs" data-approval-action="hold">Ask for changes</button>
            <button type="button" class="metro-btn metro-btn-ghost !py-1.5 !px-3 !text-xs" data-approval-action="reject">Don't send</button>
          </div>
        </div>
      </div>

      <!-- Floating Glass Composer -->
      <form class="absolute left-3 right-3 bottom-3 metro-float px-3 py-2 flex items-center gap-2"
        onsubmit="event.preventDefault(); MetroUI.toast('Sent (simulated preview).');">
        <input type="text" placeholder="Ask Metro anything..." class="flex-1 min-w-0 bg-transparent border-0 outline-none text-sm" />
        <select class="metro-select !w-40 !py-1.5 !text-xs !bg-transparent hidden sm:block">
          <option>OpenRouter (ZDR)</option>
          <option>Claude Sonnet 4.6</option>
          <option>Local offline model</option>
        </select>
        <button type="submit" class="metro-btn metro-btn-primary !py-1.5 !px-3 !text-xs">↑</button>
      </form>
    </div>
  </div>
</div>`,
    renderPreview: (onToast) => (
      <div className="w-full text-left">
        <CatchupDemo onToast={onToast} />
      </div>
    ),
  },
];
