import type { ComparePack } from '@/types/studio';

export interface BreakpointInfo {
  name: 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  minWidth: number;
  rangeLabel: string;
  badgeClass: string;
}

export const TAILWIND_BREAKPOINTS: BreakpointInfo[] = [
  {
    name: 'base',
    minWidth: 0,
    rangeLabel: '< 640px',
    badgeClass: 'bg-rose-100 text-rose-700 border-rose-200 dark:text-rose-200 dark:bg-rose-500/20 dark:border-rose-400/25',
  },
  {
    name: 'sm',
    minWidth: 640,
    rangeLabel: '640–767px',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-200 dark:text-amber-200 dark:bg-amber-500/20 dark:border-amber-400/25',
  },
  {
    name: 'md',
    minWidth: 768,
    rangeLabel: '768–1023px',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-200 dark:text-sky-200 dark:bg-sky-500/20 dark:border-sky-400/25',
  },
  {
    name: 'lg',
    minWidth: 1024,
    rangeLabel: '1024–1279px',
    badgeClass:
      'bg-emerald-100 text-emerald-800 border-emerald-200 dark:text-emerald-200 dark:bg-emerald-500/20 dark:border-emerald-400/25',
  },
  {
    name: 'xl',
    minWidth: 1280,
    rangeLabel: '1280–1535px',
    badgeClass:
      'bg-violet-100 text-violet-800 border-violet-200 dark:text-violet-200 dark:bg-violet-500/20 dark:border-violet-400/25',
  },
  {
    name: '2xl',
    minWidth: 1536,
    rangeLabel: '≥ 1536px',
    badgeClass:
      'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200 dark:text-fuchsia-200 dark:bg-fuchsia-500/20 dark:border-fuchsia-400/25',
  },
];

export const SNAP_WIDTHS = [375, 390, 430, 640, 768, 1024, 1280, 1440, 1536, 1920];

export const getBreakpointInfo = (width: number): BreakpointInfo => {
  for (let i = TAILWIND_BREAKPOINTS.length - 1; i >= 0; i--) {
    if (width >= TAILWIND_BREAKPOINTS[i].minWidth) {
      return TAILWIND_BREAKPOINTS[i];
    }
  }
  return TAILWIND_BREAKPOINTS[0];
};

export const snapWidth = (width: number, threshold = 10): number => {
  for (const target of SNAP_WIDTHS) {
    if (Math.abs(width - target) <= threshold) return target;
  }
  return width;
};

const gcd = (a: number, b: number): number => {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
};

export const formatAspectRatio = (width: number, height: number): string => {
  const divisor = gcd(width, height);
  const w = Math.round(width / divisor);
  const h = Math.round(height / divisor);
  if (w > 32 || h > 32) {
    return `${(width / height).toFixed(2)}:1`;
  }
  return `${w}:${h}`;
};

export const COMPARE_PACKS: ComparePack[] = [
  {
    id: 'core-trio',
    label: 'Core Trio',
    description: 'Phone, tablet, and laptop side by side',
    deviceKeys: ['iphone-16-pro', 'ipad-air-5', 'macbook-pro-14-m4'],
  },
  {
    id: 'mobile-fleet',
    label: 'Mobile Fleet',
    description: 'Compare compact, standard, and flagship phones',
    deviceKeys: ['iphone-se-2022', 'iphone-16-pro', 'samsung-s25-ultra', 'pixel-9-pro-xl'],
  },
  {
    id: 'apple-ecosystem',
    label: 'Apple Suite',
    description: 'iPhone 16 Pro, iPad Pro M4, MacBook Air, Studio Display',
    deviceKeys: ['iphone-16-pro', 'ipad-pro-11-m4', 'macbook-air-15-m3', 'studio-display-27'],
  },
  {
    id: 'breakpoints',
    label: 'Breakpoints',
    description: 'Test base, sm/md tablet, laptop, and FHD desktop',
    deviceKeys: ['iphone-16', 'ipad-mini-6', 'ipad-pro-12-2022', 'generic-720p', 'generic-1080p'],
  },
];
