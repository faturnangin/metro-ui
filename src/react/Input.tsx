import React from 'react';
import { IconSearch } from './Icons';
import { Kbd } from './Badge';

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({
  className = '',
  ...props
}) => <input className={`metro-input ${className}`} {...props} />;

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({
  className = '',
  ...props
}) => <select className={`metro-select ${className}`} {...props} />;

export const SearchButton: React.FC<{
  placeholder?: string;
  shortcut?: string;
  onClick?: () => void;
  className?: string;
}> = ({ placeholder = 'Search', shortcut = 'Ctrl K', onClick, className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[var(--r-page)] bg-[var(--surface)] border border-[var(--line)] text-sm text-[var(--ink-3)] hover:border-[var(--line-strong)] transition-colors cursor-pointer ${className}`}
  >
    <span className="inline-flex items-center gap-2">
      <IconSearch size={15} />
      <span>{placeholder}</span>
    </span>
    {shortcut && <Kbd>{shortcut}</Kbd>}
  </button>
);
