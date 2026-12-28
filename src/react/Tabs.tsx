import React from 'react';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

export const Tabs: React.FC<{
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
  tabClassName?: string;
}> = ({ items, activeId, onChange, className = '', tabClassName = '' }) => (
  <div className={`metro-tabs ${className}`} role="tablist">
    {items.map((item) => {
      const active = item.id === activeId;
      return (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={active}
          className={`metro-tab ${tabClassName}`}
          onClick={() => onChange(item.id)}
        >
          {item.label}
          {typeof item.count === 'number' && (
            <span className="ml-1.5 text-xs text-[var(--ink-3)] font-medium">
              {item.count}
            </span>
          )}
        </button>
      );
    })}
  </div>
);
