import React, { useEffect, useState } from 'react';

export const MetroLoader: React.FC<{ label?: string; durationMs?: number }> = ({
  label = 'metro/ui',
  durationMs = 520,
}) => {
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), durationMs);
    const doneTimer = setTimeout(() => setDone(true), durationMs + 340);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [durationMs]);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center gap-4 bg-[var(--bg)] text-[var(--ink)] transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="text-2xl font-extralight tracking-tight">{label}</div>
      <div className="metro-progress-dots" role="status" aria-label="Loading">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
};
