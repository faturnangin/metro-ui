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
} from '../react';
import { CatchupDemo } from '../templates/CatchupDemo';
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
    htmlCode: `<button class="metro-btn metro-btn-primary">Primary</button>
<button class="metro-btn metro-btn-secondary">Secondary</button>
<button class="metro-btn metro-btn-danger">Approval</button>
<button class="metro-btn metro-btn-ghost">Ghost</button>`,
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
    htmlCode: `<div class="metro-tile metro-tile-deep p-5">
  <span class="text-2xl font-light">3:00 PM</span>
  <span class="text-xs text-white/80">Unload the kiln</span>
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
    htmlCode: `<input class="metro-input" placeholder="Project name" />
<select class="metro-select"><option>Ask first</option></select>
<textarea class="metro-input" placeholder="Notes..."></textarea>`,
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
    htmlCode: `<div class="metro-tile metro-tile-accent p-6">
  <div class="text-2xl font-light">Beta shifts to March 9</div>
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
    htmlCode: `<span class="metro-spinner"></span>
<span class="metro-spinner metro-spinner-sm"></span>
<span class="metro-spinner metro-spinner-lg"></span>`,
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
    htmlCode: `<div class="metro-tabs" role="tablist">
  <button class="metro-tab" aria-selected="true">calendar</button>
  <button class="metro-tab" aria-selected="false">tasks</button>
</div>`,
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
    htmlCode: `<div class="metro-scroll-area metro-scroll max-h-[220px] p-3">...</div>`,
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
    htmlCode: `<div class="metro-card p-4 max-w-xs">
  <div class="grid grid-cols-7 gap-1">
    <button class="metro-cal-day" data-selected="true">27</button>
    <button class="metro-cal-day" data-today="true">28</button>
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
    htmlCode: `<details class="metro-card p-4">
  <summary class="font-medium cursor-pointer">Your data (3)</summary>
  <p class="text-sm mt-2">Memory, Files, and Notes.</p>
</details>`,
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
    htmlCode: `<div class="metro-dropdown">
  <button class="metro-dropdown-item">New chat</button>
  <button class="metro-dropdown-item metro-dropdown-item-danger">Delete</button>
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
    htmlCode: `<input type="range" class="metro-slider" min="0" max="28" value="14" />`,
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
    htmlCode: `<span class="metro-avatar w-10 h-10 text-sm">MO</span>
<span class="metro-avatar metro-avatar-circle w-10 h-10 text-sm">JW</span>`,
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
    htmlCode: `<div class="metro-accordion-item">
  <button class="metro-accordion-trigger" data-metro-accordion aria-expanded="false">
    <span>Does it use Inter Variable?</span><span data-acc-icon>+</span>
  </button>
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
    htmlCode: `<div class="metro-toast">Changes saved successfully.</div>`,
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
    htmlCode: `<span class="metro-badge metro-badge-hot">Needs your OK</span>
<kbd class="metro-kbd">⌘ K</kbd>`,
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
  // ---------- BLOCKS ----------
  {
    id: 'start-screen',
    title: 'Windows 8 Start Screen',
    category: 'Blocks',
    description: 'Authentic animated Metro Start screen with staggered tile cascade, 3D tilt press, hover peek mail tile, live waveform, and replay button.',
    cli: 'node scripts/add.mjs start-screen',
    cssClasses: ['.metro-tile', '.metro-animate-tile', '.metro-tile-peek'],
    reactCode: `import { WindowsStartScreenBlock } from './templates/MetroBlocks';

<WindowsStartScreenBlock onToast={(msg) => console.log(msg)} />`,
    htmlCode: `<div class="grid sm:grid-cols-4 gap-3">
  <div class="metro-tile metro-tile-accent metro-animate-tile p-5">Morning brief</div>
  <div class="metro-tile metro-tile-deep metro-animate-tile p-5">3:00 PM Calendar</div>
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
    htmlCode: `<div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
  <div class="metro-tile metro-tile-accent p-4">Revenue · $48.2K</div>
  <div class="metro-tile metro-tile-deep p-4">Users · 12,480</div>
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
    htmlCode: `<div class="metro-card p-6 space-y-4">
  <input type="range" class="metro-slider" min="0" max="32" value="18" />
  <button class="metro-btn metro-btn-primary">Save changes</button>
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
    htmlCode: `<!-- Link metro-ui.css + metro-vanilla.js from html/starter.html -->
<a href="/html/starter.html" class="metro-btn metro-btn-primary">Open Plain HTML Starter</a>`,
    renderPreview: (onToast) => (
      <div className="w-full text-left">
        <CatchupDemo onToast={onToast} />
      </div>
    ),
  },
];
