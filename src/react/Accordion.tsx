import React, { useState } from 'react';
import { IconPlus, IconX } from './Icons';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export const Accordion: React.FC<{ items: AccordionItem[]; className?: string }> = ({
  items,
  className = '',
}) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className={`border-t border-[var(--line)] ${className}`}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="metro-accordion-item">
            <button
              type="button"
              className="metro-accordion-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>{item.question}</span>
              <span className="text-[var(--ink-3)] shrink-0">
                {isOpen ? <IconX size={18} /> : <IconPlus size={18} />}
              </span>
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-[0.95rem] leading-relaxed text-[var(--ink-2)]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
