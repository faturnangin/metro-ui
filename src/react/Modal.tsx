import React, { useEffect, useRef, useState } from 'react';
import { IconX, IconCheck } from './Icons';

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ open, onClose, title, subtitle, children }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="metro-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="metro-modal max-h-[88vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[var(--line)] shrink-0">
          <div>
            <h3 className="text-base font-semibold text-[var(--ink)]">{title}</h3>
            {subtitle && <p className="text-xs text-[var(--ink-3)] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            className="metro-btn-icon -mr-1.5 -mt-1"
            onClick={onClose}
            aria-label="Close modal"
          >
            <IconX size={18} />
          </button>
        </div>
        <div className="p-5 overflow-y-auto metro-scroll flex-1">{children}</div>
      </div>
    </div>
  );
};

export const Popover: React.FC<{
  trigger: React.ReactNode;
  title?: string;
  align?: 'left' | 'right';
  children: React.ReactNode;
  className?: string;
}> = ({ trigger, title, align = 'left', children, className = '' }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={`relative inline-block ${className}`} ref={ref}>
      <div onClick={() => setOpen((o) => !o)} className="inline-flex">
        {trigger}
      </div>
      {open && (
        <div
          className={`metro-float absolute ${align === 'right' ? 'right-0' : 'left-0'} mt-2 w-72 p-4 z-70 space-y-2.5`}
          role="dialog"
        >
          {title && (
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-3)]">
                {title}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="metro-btn-icon !w-6 !h-6"
                aria-label="Close popover"
              >
                <IconX size={14} />
              </button>
            </div>
          )}
          {children}
        </div>
      )}
    </div>
  );
};

export const Toast: React.FC<{ message: string | null; onClose?: () => void }> = ({
  message,
}) => {
  if (!message) return null;
  return (
    <div className="metro-toast" role="status" aria-live="polite">
      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#34d399]/20 text-[#34d399]">
        <IconCheck size={12} />
      </span>
      <span>{message}</span>
    </div>
  );
};
