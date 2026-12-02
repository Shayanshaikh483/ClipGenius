import React from 'react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number | string;
}

const defaultProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const Sparkles: React.FC<IconProps> = ({ className = 'w-5 h-5', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </svg>
);

export const Star: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export const Users: React.FC<IconProps> = ({ className = 'w-5 h-5', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export const ArrowRight: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export const PlayCircle: React.FC<IconProps> = ({ className = 'w-5 h-5', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="10 8 16 12 10 16 10 8" />
  </svg>
);

export const ShieldCheck: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const ShieldAlert: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </svg>
);

export const Shield: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
  </svg>
);

export const Menu: React.FC<IconProps> = ({ className = 'w-6 h-6', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

export const X: React.FC<IconProps> = ({ className = 'w-5 h-5', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const Heart: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

export const UserCheck: React.FC<IconProps> = ({ className = 'w-6 h-6', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <polyline points="16 11 18 13 22 9" />
  </svg>
);

export const Subtitles: React.FC<IconProps> = ({ className = 'w-6 h-6', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <rect width="20" height="15" x="2" y="4.5" rx="2" />
    <path d="M7 15h4M15 15h2M7 11h2M13 11h4" />
  </svg>
);

export const Flame: React.FC<IconProps> = ({ className = 'w-5 h-5', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
);

export const Share2: React.FC<IconProps> = ({ className = 'w-5 h-5', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
    <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
  </svg>
);

export const FileText: React.FC<IconProps> = ({ className = 'w-6 h-6', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </svg>
);

export const Zap: React.FC<IconProps> = ({ className = 'w-5 h-5', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

export const Check: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const Link: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

export const Cpu: React.FC<IconProps> = ({ className = 'w-5 h-5', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <rect width="16" height="16" x="4" y="4" rx="2" />
    <rect width="6" height="6" x="9" y="9" rx="1" />
    <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
  </svg>
);

export const Rocket: React.FC<IconProps> = ({ className = 'w-5 h-5', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);

export const CheckCircle: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

export const CheckCircle2: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const Info: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
);

export const HelpCircle: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
);

export const ChevronDown: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const Mail: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export const Lock: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

export const Download: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>
);

export const Clock: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export const Copy: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

export const ExternalLink: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);

export const AlertCircle: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </svg>
);

export const AlertTriangle: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" x2="12" y1="9" y2="13" />
    <line x1="12" x2="12.01" y1="17" y2="17" />
  </svg>
);

export const FileCheck: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="m9 15 2 2 4-4" />
  </svg>
);

export const Scale: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="M7 21h10" />
    <path d="M12 3v18" />
    <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
  </svg>
);

export const Layers: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
  </svg>
);

export const Scissors: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <circle cx="6" cy="6" r="3" />
    <path d="M8.12 8.12 12 12" />
    <path d="M20 4 8.12 15.88" />
    <circle cx="6" cy="18" r="3" />
    <path d="M14.8 14.8 20 20" />
  </svg>
);

export const Wand2: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z" />
    <path d="m14 7 3 3" />
    <path d="M5 6v4" />
    <path d="M19 14v4" />
    <path d="M10 2v2" />
    <path d="M7 8H3" />
    <path d="M21 16h-4" />
    <path d="M11 3H9" />
  </svg>
);

export const Eye: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const Sliders: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <line x1="4" x2="4" y1="21" y2="14" />
    <line x1="4" x2="4" y1="10" y2="3" />
    <line x1="12" x2="12" y1="21" y2="12" />
    <line x1="12" x2="12" y1="8" y2="3" />
    <line x1="20" x2="20" y1="21" y2="16" />
    <line x1="20" x2="20" y1="12" y2="3" />
    <line x1="1" x2="7" y1="14" y2="14" />
    <line x1="9" x2="15" y1="8" y2="8" />
    <line x1="17" x2="23" y1="16" y2="16" />
  </svg>
);

export const Type: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <polyline points="4 7 4 4 20 4 20 7" />
    <line x1="9" x2="15" y1="20" y2="20" />
    <line x1="12" x2="12" y1="4" y2="20" />
  </svg>
);

export const Volume2: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

export const Play: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <polygon points="6 3 20 12 6 21 6 3" />
  </svg>
);

export const Pause: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <rect width="4" height="16" x="6" y="4" />
    <rect width="4" height="16" x="14" y="4" />
  </svg>
);

export const TrendingUp: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

export const Upload: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </svg>
);

export const FileVideo: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="m10 15 5-3-5-3v6Z" />
  </svg>
);

export const ClipboardPaste: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg className={className} {...defaultProps} {...props}>
    <path d="M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z" />
    <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10" />
    <path d="m17 10 4 4-4 4" />
  </svg>
);
