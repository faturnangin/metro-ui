import React from 'react';

export type TileVariant = 'accent' | 'deep' | 'hot' | 'surface' | 'glass';

export interface TileProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: TileVariant;
}

export const Tile: React.FC<TileProps> = ({
  variant = 'surface',
  className = '',
  children,
  ...props
}) => (
  <div className={`metro-tile metro-tile-${variant} ${className}`} {...props}>
    {children}
  </div>
);

const WAVE_HEIGHTS = [24, 38, 18, 52, 76, 44, 92, 60, 32, 82, 54, 96, 68, 42, 78, 36, 64, 28, 46, 22];

export const Waveform: React.FC<{ playing?: boolean; className?: string }> = ({
  playing = true,
  className = '',
}) => (
  <div
    className={`flex items-center gap-[3px] h-10 ${playing ? '' : 'metro-wave-paused'} ${className}`}
    aria-hidden="true"
  >
    {WAVE_HEIGHTS.map((h, i) => (
      <span
        key={i}
        className="metro-wave-bar inline-block w-[3px] rounded-[1px] bg-current opacity-90"
        style={{
          height: `${h}%`,
          animationDelay: `${(i % 7) * 0.12}s`,
        }}
      />
    ))}
  </div>
);
