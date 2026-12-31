import type { DeviceCategory } from '@/types/IScreenSizes';
import type { CategoryName } from '@/types/studio';

export interface PastelCategoryStyle {
  softBg: string;
  activeBg: string;
  badgeClass: string;
  topBarClass: string;
  iconBg: string;
  glowColor: string;
  friendlyLabel: string;
  dotColor: string;
}

export const CATEGORY_PASTELS: Record<CategoryName, PastelCategoryStyle> = {
  Mobile: {
    softBg: 'bg-violet-50/90 hover:bg-violet-100/80 dark:bg-violet-500/15 dark:hover:bg-violet-500/25',
    activeBg: 'bg-violet-500 text-white shadow-sm shadow-violet-500/25',
    badgeClass:
      'bg-violet-100 text-violet-800 border-violet-200/90 dark:bg-violet-500/20 dark:text-violet-200 dark:border-violet-400/25',
    topBarClass: 'from-violet-400 via-purple-400 to-fuchsia-400',
    iconBg: 'bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300',
    glowColor: 'rgba(167, 139, 250, 0.32)',
    friendlyLabel: 'Phone',
    dotColor: '#a78bfa',
  },
  Tablet: {
    softBg: 'bg-sky-50/90 hover:bg-sky-100/80 dark:bg-sky-500/15 dark:hover:bg-sky-500/25',
    activeBg: 'bg-sky-500 text-white shadow-sm shadow-sky-500/25',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-200/90 dark:bg-sky-500/20 dark:text-sky-200 dark:border-sky-400/25',
    topBarClass: 'from-sky-400 via-cyan-400 to-blue-400',
    iconBg: 'bg-sky-100 text-sky-600 dark:bg-sky-500/20 dark:text-sky-300',
    glowColor: 'rgba(125, 211, 252, 0.34)',
    friendlyLabel: 'Tablet',
    dotColor: '#38bdf8',
  },
  Laptop: {
    softBg: 'bg-emerald-50/90 hover:bg-emerald-100/80 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25',
    activeBg: 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/25',
    badgeClass:
      'bg-emerald-100 text-emerald-800 border-emerald-200/90 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/25',
    topBarClass: 'from-emerald-400 via-teal-400 to-cyan-400',
    iconBg: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300',
    glowColor: 'rgba(110, 231, 183, 0.32)',
    friendlyLabel: 'Laptop',
    dotColor: '#34d399',
  },
  Desktop: {
    softBg: 'bg-orange-50/90 hover:bg-orange-100/80 dark:bg-orange-500/15 dark:hover:bg-orange-500/25',
    activeBg: 'bg-orange-500 text-white shadow-sm shadow-orange-500/25',
    badgeClass:
      'bg-orange-100 text-orange-800 border-orange-200/90 dark:bg-orange-500/20 dark:text-orange-200 dark:border-orange-400/25',
    topBarClass: 'from-orange-300 via-amber-300 to-rose-400',
    iconBg: 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-300',
    glowColor: 'rgba(253, 186, 116, 0.34)',
    friendlyLabel: 'Desktop',
    dotColor: '#fb923c',
  },
  Generic: {
    softBg: 'bg-rose-50/90 hover:bg-rose-100/80 dark:bg-rose-500/15 dark:hover:bg-rose-500/25',
    activeBg: 'bg-rose-500 text-white shadow-sm shadow-rose-500/25',
    badgeClass:
      'bg-rose-100 text-rose-800 border-rose-200/90 dark:bg-rose-500/20 dark:text-rose-200 dark:border-rose-400/25',
    topBarClass: 'from-rose-300 via-pink-400 to-fuchsia-400',
    iconBg: 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300',
    glowColor: 'rgba(253, 164, 175, 0.34)',
    friendlyLabel: 'Standard',
    dotColor: '#fb7185',
  },
  Custom: {
    softBg: 'bg-amber-50/90 hover:bg-amber-100/80 dark:bg-amber-500/15 dark:hover:bg-amber-500/25',
    activeBg: 'bg-amber-500 text-white shadow-sm shadow-amber-500/25',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-200/90 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/25',
    topBarClass: 'from-amber-300 via-yellow-300 to-orange-300',
    iconBg: 'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300',
    glowColor: 'rgba(252, 211, 77, 0.32)',
    friendlyLabel: 'Custom',
    dotColor: '#fbbf24',
  },
};

export const getFriendlyBreakpointLabel = (width: number): string => {
  if (width < 640) return 'Phone';
  if (width < 768) return 'Large Phone';
  if (width < 1024) return 'Tablet';
  if (width < 1280) return 'Laptop';
  if (width < 1536) return 'Desktop';
  return 'Widescreen';
};

export const getCategoryPastel = (category: DeviceCategory | 'Custom'): PastelCategoryStyle =>
  CATEGORY_PASTELS[category] ?? CATEGORY_PASTELS.Desktop;
