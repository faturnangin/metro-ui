import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 18, props?: IconProps) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...props,
});

export const LogoMark: React.FC<{ size?: number; className?: string }> = ({ size = 24, className }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <rect width="28" height="28" rx="4" fill="var(--brand)" />
    <path
      d="M8.5 8.5v7.2a5.5 5.5 0 0 0 11 0V8.5"
      stroke="#fff"
      strokeWidth="2.8"
      strokeLinecap="square"
    />
    <rect x="7" y="6.5" width="3" height="2" fill="#fff" />
    <rect x="18" y="6.5" width="3" height="2" fill="#fff" />
  </svg>
);

export const IconSearch: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const IconSun: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

export const IconMoon: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
  </svg>
);

export const IconMenu: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconX: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const IconPlus: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconArrowRight: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconArrowUp: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="m5 12 5 5L20 7" />
  </svg>
);

export const IconMail: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const IconCalendar: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
  </svg>
);

export const IconShield: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M12 3 4 6v6c0 5 3.4 8.5 8 9 4.6-.5 8-4 8-9V6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const IconHeadphones: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
    <rect x="3" y="14" width="4" height="6" rx="1" />
    <rect x="17" y="14" width="4" height="6" rx="1" />
  </svg>
);

export const IconPlay: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)} fill="currentColor" stroke="none">
    <path d="M7 5.5v13l11-6.5-11-6.5Z" />
  </svg>
);

export const IconPause: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)} fill="currentColor" stroke="none">
    <rect x="6" y="5" width="4" height="14" />
    <rect x="14" y="5" width="4" height="14" />
  </svg>
);

export const IconGrid: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

export const IconFile: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </svg>
);

export const IconFolder: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
  </svg>
);

export const IconClock: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const IconSettings: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
  </svg>
);

export const IconCopy: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <rect x="9" y="9" width="11" height="11" rx="1.5" />
    <path d="M5 15V5a1.5 1.5 0 0 1 1.5-1.5H15" />
  </svg>
);

export const IconLink: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 1 0-7.07-7.07L11 5" />
    <path d="M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 1 0 7.07 7.07L13 19" />
  </svg>
);

export const IconSpark: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z" />
  </svg>
);

export const IconPaperclip: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
  </svg>
);

export const IconMic: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>
);

export const IconDownload: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16" />
  </svg>
);

export const IconSidebar: React.FC<IconProps> = ({ size, ...p }) => (
  <svg {...base(size, p)}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M9 4v16" />
  </svg>
);

export const IconGithub: React.FC<IconProps> = ({ size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);
