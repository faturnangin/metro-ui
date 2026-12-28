import React from 'react';

export type BadgeVariant = 'hot' | 'accent' | 'ok' | 'warn' | 'bad' | 'neutral';

export const Badge: React.FC<
  React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }
> = ({ variant = 'neutral', className = '', ...props }) => (
  <span className={`metro-badge metro-badge-${variant} ${className}`} {...props} />
);

export const Kbd: React.FC<React.HTMLAttributes<HTMLElement>> = ({
  className = '',
  ...props
}) => <kbd className={`metro-kbd ${className}`} {...props} />;
