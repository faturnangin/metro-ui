import React, { useEffect, useRef, useState } from 'react';
import { IconArrowRight, IconX } from './Icons';

/* ---------- Spinner ---------- */
export const Spinner: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}> = ({ size = 'md', label, className = '' }) => (
  <span className={`inline-flex items-center gap-2 ${className}`} role="status" aria-live="polite">
    <span
      className={`metro-spinner ${size === 'sm' ? 'metro-spinner-sm' : size === 'lg' ? 'metro-spinner-lg' : ''}`}
    />
    {label && <span className="text-sm text-[var(--ink-2)]">{label}</span>}
  </span>
);

/* ---------- Slider ---------- */
export const Slider: React.FC<{
  value: number;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  unit?: string;
  onChange: (val: number) => void;
  className?: string;
}> = ({ value, min = 0, max = 100, step = 1, label, unit = '', onChange, className = '' }) => (
  <div className={`w-full space-y-2 ${className}`}>
    {(label || unit !== undefined) && (
      <div className="flex items-center justify-between text-xs font-medium">
        <span className="text-[var(--ink)]">{label}</span>
        <span className="text-[var(--ink-3)] font-mono tabular-nums">
          {value}
          {unit}
        </span>
      </div>
    )}
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="metro-slider"
    />
  </div>
);

/* ---------- Avatar ---------- */
export const Avatar: React.FC<{
  initials: string;
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
  shape?: 'square' | 'circle';
  status?: 'online' | 'busy' | 'offline';
  className?: string;
}> = ({ initials, src, alt = '', size = 'md', shape = 'square', status, className = '' }) => {
  const dims =
    size === 'sm' ? 'w-8 h-8 text-xs' : size === 'lg' ? 'w-12 h-12 text-base' : 'w-10 h-10 text-sm';
  const dotColor =
    status === 'online' ? 'var(--ok)' : status === 'busy' ? 'var(--tile-hot)' : 'var(--line-strong)';

  return (
    <span className={`relative inline-flex ${className}`}>
      <span
        className={`metro-avatar ${dims} ${shape === 'circle' ? 'metro-avatar-circle' : ''}`}
        title={alt || initials}
      >
        {src ? (
          <img src={src} alt={alt} className="w-full h-full object-cover" />
        ) : (
          initials.slice(0, 2).toUpperCase()
        )}
      </span>
      {status && (
        <span
          className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[var(--surface)]"
          style={{ backgroundColor: dotColor }}
          aria-label={status}
        />
      )}
    </span>
  );
};

/* ---------- Collapsible ---------- */
export const Collapsible: React.FC<{
  title: string;
  defaultOpen?: boolean;
  count?: number;
  children: React.ReactNode;
  className?: string;
}> = ({ title, defaultOpen = false, count, children, className = '' }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`metro-card overflow-hidden ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between px-4 py-3 bg-transparent border-0 text-sm font-medium text-[var(--ink)] hover:bg-[var(--sunken)]/60 cursor-pointer transition-colors"
      >
        <span className="inline-flex items-center gap-2">
          <span>{title}</span>
          {typeof count === 'number' && (
            <span className="metro-nav-count">{count}</span>
          )}
        </span>
        <span
          className={`text-[var(--ink-3)] text-xs transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        >
          ▾
        </span>
      </button>
      {open && <div className="px-4 pb-4 pt-1 border-t border-[var(--line)]">{children}</div>}
    </div>
  );
};

/* ---------- Dropdown ---------- */
export interface DropdownItem {
  id: string;
  label: string;
  shortcut?: string;
  danger?: boolean;
  onSelect: () => void;
}

export const Dropdown: React.FC<{
  triggerLabel: string;
  items: DropdownItem[];
  align?: 'left' | 'right';
  className?: string;
}> = ({ triggerLabel, items, align = 'left', className = '' }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  return (
    <div className={`relative inline-block ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="metro-btn metro-btn-secondary"
      >
        <span>{triggerLabel}</span>
        <span className="text-xs text-[var(--ink-3)]">▾</span>
      </button>
      {open && (
        <div
          className={`metro-dropdown absolute ${align === 'right' ? 'right-0' : 'left-0'} mt-2`}
          role="menu"
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              className={`metro-dropdown-item ${item.danger ? 'metro-dropdown-item-danger' : ''}`}
              onClick={() => {
                item.onSelect();
                setOpen(false);
              }}
            >
              <span>{item.label}</span>
              {item.shortcut && (
                <span className="font-mono text-[0.68rem] text-[var(--ink-3)]">{item.shortcut}</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------- Carousel ---------- */
export interface CarouselSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  tone?: 'accent' | 'deep' | 'hot' | 'glass';
}

export const Carousel: React.FC<{ slides: CarouselSlide[]; className?: string }> = ({
  slides,
  className = '',
}) => {
  const [idx, setIdx] = useState(0);
  const slide = slides[idx];

  const prev = () => setIdx((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIdx((i) => (i + 1) % slides.length);

  const bgClass =
    slide.tone === 'deep'
      ? 'metro-tile-deep'
      : slide.tone === 'hot'
        ? 'metro-tile-hot'
        : slide.tone === 'glass'
          ? 'metro-tile-glass'
          : 'metro-tile-accent';

  return (
    <div className={`w-full space-y-3 ${className}`}>
      <div className={`metro-tile ${bgClass} min-h-[200px] p-6 sm:p-8`}>
        <div className="flex items-center justify-between text-xs uppercase tracking-wider opacity-80 font-semibold">
          <span>{slide.eyebrow}</span>
          <span>
            {idx + 1} / {slides.length}
          </span>
        </div>
        <div className="my-5">
          <h3 className="text-2xl sm:text-3xl font-light tracking-tight">{slide.title}</h3>
          <p className="text-sm opacity-85 mt-2 max-w-lg leading-relaxed">{slide.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-[1px] border-0 cursor-pointer transition-all ${
                  i === idx ? 'w-6 bg-current' : 'w-2 bg-current opacity-35'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              className="px-2.5 py-1 text-xs font-semibold rounded-[var(--r-xs)] bg-black/15 hover:bg-black/25 text-current border-0 cursor-pointer"
              aria-label="Previous slide"
            >
              ←
            </button>
            <button
              type="button"
              onClick={next}
              className="px-2.5 py-1 text-xs font-semibold rounded-[var(--r-xs)] bg-black/15 hover:bg-black/25 text-current border-0 cursor-pointer inline-flex items-center"
              aria-label="Next slide"
            >
              <IconArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------- Scroll Area ---------- */
export const ScrollArea: React.FC<{
  children: React.ReactNode;
  maxHeight?: string;
  className?: string;
}> = ({ children, maxHeight = '220px', className = '' }) => (
  <div className={`metro-scroll-area metro-scroll ${className}`} style={{ maxHeight }}>
    {children}
  </div>
);

/* ---------- Calendar (Interactive Month + Easy Year Picker) ---------- */
const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const YEARS = Array.from({ length: 21 }, (_, i) => 2016 + i);

function buildMonthCells(year: number, month: number) {
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: { day: number; muted: boolean; date: Date }[] = [];
  for (let i = 0; i < firstWeekday; i++) {
    const dt = new Date(year, month, -firstWeekday + i + 1);
    cells.push({ day: dt.getDate(), muted: true, date: dt });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, muted: false, date: new Date(year, month, d) });
  }
  while (cells.length % 7 !== 0) {
    const dayNum = cells.length - firstWeekday - daysInMonth + 1;
    cells.push({ day: dayNum, muted: true, date: new Date(year, month + 1, dayNum) });
  }
  return cells;
}

export const Calendar: React.FC<{
  selectedDay?: number;
  onSelectDay?: (date: Date) => void;
  className?: string;
}> = ({ selectedDay = 27, onSelectDay, className = '' }) => {
  const [cursor, setCursor] = useState(new Date(2026, 11, 1));
  const [selected, setSelected] = useState<Date>(new Date(2026, 11, selectedDay));

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const cells = buildMonthCells(year, month);

  return (
    <div className={`metro-card p-4 w-full max-w-xs ${className}`}>
      <div className="flex items-center gap-1.5 mb-3">
        <button
          type="button"
          className="metro-btn-icon !w-7 !h-7 shrink-0"
          onClick={() => setCursor(new Date(year, month - 1, 1))}
          aria-label="Previous month"
        >
          ‹
        </button>
        <select
          className="metro-select !py-1 !pl-2 !pr-6 !text-xs flex-1 min-w-0"
          value={month}
          onChange={(e) => setCursor(new Date(year, Number(e.target.value), 1))}
          aria-label="Month"
        >
          {MONTHS.map((m, i) => (
            <option key={m} value={i}>{m}</option>
          ))}
        </select>
        <select
          className="metro-select !py-1 !pl-2 !pr-6 !text-xs !w-20 shrink-0"
          value={year}
          onChange={(e) => setCursor(new Date(Number(e.target.value), month, 1))}
          aria-label="Year"
        >
          {YEARS.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
        <button
          type="button"
          className="metro-btn-icon !w-7 !h-7 shrink-0"
          onClick={() => setCursor(new Date(year, month + 1, 1))}
          aria-label="Next month"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-1">
        {WEEKDAYS.map((w) => (
          <div key={w} className="text-center text-[0.7rem] font-medium text-[var(--ink-3)] py-1">
            {w}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((c, i) => {
          const isSel =
            !c.muted &&
            selected.getFullYear() === year &&
            selected.getMonth() === month &&
            selected.getDate() === c.day;
          const isToday = !c.muted && year === 2026 && month === 11 && c.day === 28;
          return (
            <button
              key={i}
              type="button"
              disabled={c.muted}
              data-muted={c.muted}
              data-selected={isSel}
              data-today={isToday}
              className="metro-cal-day"
              onClick={() => {
                setSelected(c.date);
                onSelectDay?.(c.date);
              }}
            >
              {c.day}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- Date Range Picker ---------- */
export const DateRangePicker: React.FC<{
  onChange?: (start: Date, end: Date | null) => void;
  className?: string;
}> = ({ onChange, className = '' }) => {
  const [cursor, setCursor] = useState(new Date(2026, 11, 1));
  const [start, setStart] = useState<Date>(new Date(2026, 11, 10));
  const [end, setEnd] = useState<Date | null>(new Date(2026, 11, 18));

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const cells = buildMonthCells(year, month);

  const pick = (dt: Date) => {
    if (!start || (start && end)) {
      setStart(dt);
      setEnd(null);
      onChange?.(dt, null);
    } else if (dt < start) {
      setEnd(start);
      setStart(dt);
      onChange?.(dt, start);
    } else {
      setEnd(dt);
      onChange?.(start, dt);
    }
  };

  const fmt = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div className={`metro-card p-4 w-full max-w-xs space-y-3 ${className}`}>
      <div className="flex items-center gap-1.5">
        <button type="button" className="metro-btn-icon !w-7 !h-7 shrink-0" onClick={() => setCursor(new Date(year, month - 1, 1))}>‹</button>
        <select className="metro-select !py-1 !pl-2 !pr-6 !text-xs flex-1" value={month} onChange={(e) => setCursor(new Date(year, Number(e.target.value), 1))}>
          {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
        </select>
        <select className="metro-select !py-1 !pl-2 !pr-6 !text-xs !w-20 shrink-0" value={year} onChange={(e) => setCursor(new Date(Number(e.target.value), month, 1))}>
          {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
        <button type="button" className="metro-btn-icon !w-7 !h-7 shrink-0" onClick={() => setCursor(new Date(year, month + 1, 1))}>›</button>
      </div>

      <div className="grid grid-cols-7 gap-0.5">
        {WEEKDAYS.map((w) => (
          <div key={w} className="text-center text-[0.68rem] font-medium text-[var(--ink-3)] py-1">{w}</div>
        ))}
        {cells.map((c, i) => {
          const ts = c.date.getTime();
          const isStart = !c.muted && start && ts === start.getTime();
          const isEnd = !c.muted && end && ts === end.getTime();
          const inRange = !c.muted && start && end && ts > start.getTime() && ts < end.getTime();
          return (
            <button
              key={i}
              type="button"
              disabled={c.muted}
              data-muted={c.muted}
              data-selected={Boolean(isStart || isEnd)}
              data-in-range={Boolean(inRange)}
              className="metro-cal-day"
              onClick={() => pick(c.date)}
            >
              {c.day}
            </button>
          );
        })}
      </div>

      <div className="pt-2 border-t border-[var(--line)] text-xs text-[var(--ink-2)] flex items-center justify-between">
        <span>{fmt(start)}</span>
        <span className="text-[var(--ink-3)]">→</span>
        <span>{end ? fmt(end) : 'Pick end'}</span>
      </div>
    </div>
  );
};

/* ---------- DateTime Picker ---------- */
export const DateTimePicker: React.FC<{
  onChange?: (dt: Date) => void;
  className?: string;
}> = ({ onChange, className = '' }) => {
  const [date, setDate] = useState(new Date(2026, 11, 28, 14, 30));
  const [hour, setHour] = useState(14);
  const [minute, setMinute] = useState(30);

  const emit = (d: Date, h: number, m: number) => {
    const next = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m);
    setDate(next);
    onChange?.(next);
  };

  return (
    <div className={`metro-card p-4 w-full max-w-xs space-y-3 ${className}`}>
      <Calendar
        selectedDay={date.getDate()}
        onSelectDay={(d) => emit(d, hour, minute)}
        className="!p-0 !border-0 !shadow-none !bg-transparent"
      />
      <div className="pt-3 border-t border-[var(--line)] space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[var(--ink-2)] w-12">Time</span>
          <select
            className="metro-select !py-1 !text-xs flex-1"
            value={hour}
            onChange={(e) => {
              const h = Number(e.target.value);
              setHour(h);
              emit(date, h, minute);
            }}
          >
            {Array.from({ length: 24 }, (_, h) => (
              <option key={h} value={h}>{String(h).padStart(2, '0')}</option>
            ))}
          </select>
          <span className="text-[var(--ink-3)] font-bold">:</span>
          <select
            className="metro-select !py-1 !text-xs flex-1"
            value={minute}
            onChange={(e) => {
              const m = Number(e.target.value);
              setMinute(m);
              emit(date, hour, m);
            }}
          >
            {[0, 5, 10, 15, 20, 30, 45, 50, 55].map((m) => (
              <option key={m} value={m}>{String(m).padStart(2, '0')}</option>
            ))}
          </select>
        </div>
        <div className="text-[0.72rem] font-mono text-[var(--accent)]">
          {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {String(hour).padStart(2, '0')}:{String(minute).padStart(2, '0')}
        </div>
      </div>
    </div>
  );
};

/* ---------- Searchable Select (Combobox) ---------- */
export const SearchableSelect: React.FC<{
  options: string[];
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}> = ({ options, value, onChange, placeholder = 'Select option...', className = '' }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const filtered = options.filter((o) => o.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className={`relative w-full ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="metro-input flex items-center justify-between text-left cursor-pointer"
      >
        <span className={value ? 'text-[var(--ink)]' : 'text-[var(--ink-3)]'}>
          {value || placeholder}
        </span>
        <span className="text-xs text-[var(--ink-3)]">▾</span>
      </button>

      {open && (
        <div className="metro-dropdown absolute left-0 right-0 mt-1.5 space-y-1.5 !p-2">
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="metro-input !py-1.5 !text-xs"
          />
          <div className="max-h-44 overflow-y-auto metro-scroll space-y-0.5">
            {filtered.length === 0 ? (
              <div className="px-2.5 py-2 text-xs text-[var(--ink-3)]">No matches found.</div>
            ) : (
              filtered.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`metro-dropdown-item ${opt === value ? '!bg-[var(--accent-soft)] !text-[var(--accent)] font-semibold' : ''}`}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                    setQuery('');
                  }}
                >
                  <span>{opt}</span>
                  {opt === value && <span>✓</span>}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- Radio Group ---------- */
export const RadioGroup: React.FC<{
  name: string;
  options: { value: string; label: string; description?: string }[];
  value: string;
  onChange: (val: string) => void;
  className?: string;
}> = ({ name, options, value, onChange, className = '' }) => (
  <div className={`space-y-2 ${className}`} role="radiogroup">
    {options.map((opt) => (
      <label
        key={opt.value}
        className="flex items-start gap-2.5 cursor-pointer select-none text-sm text-[var(--ink)]"
      >
        <input
          type="radio"
          name={name}
          value={opt.value}
          checked={value === opt.value}
          onChange={() => onChange(opt.value)}
          className="metro-radio mt-0.5"
        />
        <span>
          <span className="font-medium block leading-tight">{opt.label}</span>
          {opt.description && (
            <span className="text-xs text-[var(--ink-3)] block mt-0.5">{opt.description}</span>
          )}
        </span>
      </label>
    ))}
  </div>
);

/* ---------- Textarea & Checkbox ---------- */
export const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({
  className = '',
  ...props
}) => <textarea className={`metro-input resize-y min-h-[84px] ${className}`} {...props} />;

export const Checkbox: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}> = ({ checked, onChange, label }) => (
  <label className="inline-flex items-center gap-2 text-sm text-[var(--ink)] cursor-pointer select-none">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="metro-checkbox"
    />
    {label && <span>{label}</span>}
  </label>
);

export { IconX };
