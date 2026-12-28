import React from 'react';

export const Switch: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}> = ({ checked, onChange, label, className = '' }) => (
  <label className={`inline-flex items-center gap-2.5 cursor-pointer select-none ${className}`}>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      data-checked={checked}
      className="metro-switch"
      onClick={() => onChange(!checked)}
    >
      <span className="metro-switch-thumb" />
    </button>
    {label && <span className="text-sm font-medium text-[var(--ink)]">{label}</span>}
  </label>
);
