import React, { useRef, useState } from 'react';

export const Win8TiltTile: React.FC<{
  variant: 'accent' | 'deep' | 'hot' | 'surface' | 'glass';
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}> = ({ variant, className = '', onClick, children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glare, setGlare] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 7;
    const ry = (px - 0.5) * 7;
    setStyle({
      transform: `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`,
      transition: 'transform 90ms ease-out',
    });
    setGlare({ x: px * 100, y: py * 100, active: true });
  };

  const handleDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 11;
    const ry = (px - 0.5) * 11;
    setStyle({
      transform: `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(0.968)`,
      transition: 'transform 70ms ease-out',
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)',
      transition: 'transform 340ms cubic-bezier(0.1, 0.9, 0.2, 1)',
    });
    setGlare((g) => ({ ...g, active: false }));
  };

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      onPointerMove={handleMove}
      onPointerDown={handleDown}
      onPointerUp={handleMove}
      onPointerLeave={handleLeave}
      className={`metro-tile metro-tile-${variant} relative cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${className}`}
      style={{ ...style, willChange: 'transform' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[var(--r-tile)] transition-opacity duration-200"
        style={{
          opacity: glare.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.16), transparent 60%)`,
        }}
      />
      <div className="relative z-10 flex flex-col justify-between h-full">{children}</div>
    </div>
  );
};
