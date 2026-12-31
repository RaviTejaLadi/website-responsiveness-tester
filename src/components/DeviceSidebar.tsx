import { useMemo, useState } from 'react';
import { Check, Columns2, Monitor, RotateCcw, Search, Star, X } from 'lucide-react';
import { categories } from '@/utils/categories';
import { screenSizes } from '@/utils/screenSizes';
import { COMPARE_PACKS, getBreakpointInfo } from '@/utils/breakpoints';
import { CATEGORY_PASTELS, getFriendlyBreakpointLabel } from '@/utils/pastels';
import type { CategoryName, ViewMode } from '@/types/studio';
import type { IDeviceCategories } from '@/types/IDeviceCategories';

interface DeviceSidebarProps {
  isOpen: boolean;
  viewMode: ViewMode;
  activeCategory: CategoryName;
  activeSize: string;
  customWidth: string;
  customHeight: string;
  favorites: string[];
  compareDevices: string[];
  onCloseMobile: () => void;
  onSelectCategory: (category: CategoryName) => void;
  onSelectDevice: (deviceKey: string) => void;
  onCustomWidthChange: (value: string) => void;
  onCustomHeightChange: (value: string) => void;
  onToggleFavorite: (deviceKey: string) => void;
  onToggleCompareDevice: (deviceKey: string) => void;
  onApplyComparePack: (deviceKeys: string[], label: string) => void;
  onViewModeChange: (mode: ViewMode) => void;
}

const isDeviceCategory = (value: string): value is keyof IDeviceCategories =>
  ['Mobile', 'Tablet', 'Laptop', 'Desktop', 'Generic'].includes(value);

const QUICK_CUSTOM_SIZES = [
  { label: 'Compact', w: 320, h: 568, cls: 'bg-rose-50 text-rose-800 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-200' },
  { label: 'Narrow', w: 480, h: 800, cls: 'bg-amber-50 text-amber-800 hover:bg-amber-100 dark:bg-amber-500/15 dark:text-amber-200' },
  { label: 'Foldable', w: 717, h: 512, cls: 'bg-violet-50 text-violet-800 hover:bg-violet-100 dark:bg-violet-500/15 dark:text-violet-200' },
  { label: 'Tablet', w: 768, h: 1024, cls: 'bg-sky-50 text-sky-800 hover:bg-sky-100 dark:bg-sky-500/15 dark:text-sky-200' },
  { label: 'Laptop', w: 1280, h: 720, cls: 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-200' },
  { label: 'Wide', w: 1440, h: 900, cls: 'bg-orange-50 text-orange-800 hover:bg-orange-100 dark:bg-orange-500/15 dark:text-orange-200' },
];

export function DeviceSidebar({
  isOpen,
  viewMode,
  activeCategory,
  activeSize,
  customWidth,
  customHeight,
  favorites,
  compareDevices,
  onCloseMobile,
  onSelectCategory,
  onSelectDevice,
  onCustomWidthChange,
  onCustomHeightChange,
  onToggleFavorite,
  onToggleCompareDevice,
  onApplyComparePack,
  onViewModeChange,
}: DeviceSidebarProps) {
  const [search, setSearch] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const categoryEntries = useMemo(
    () => Object.entries(categories) as [keyof IDeviceCategories, IDeviceCategories[keyof IDeviceCategories]][],
    []
  );

  const filteredDevices = useMemo(() => {
    const query = search.trim().toLowerCase();
    const baseEntries = showFavoritesOnly
      ? favorites
          .map((key) => [key, screenSizes[key]] as const)
          .filter((entry): entry is [string, (typeof screenSizes)[string]] => Boolean(entry[1]))
      : query
        ? Object.entries(screenSizes)
        : isDeviceCategory(activeCategory)
          ? categories[activeCategory].devices
          : [];

    if (!query) return baseEntries;
    return baseEntries.filter(([, device]) => {
      return (
        device.label.toLowerCase().includes(query) ||
        device.category.toLowerCase().includes(query) ||
        `${device.width}`.includes(query) ||
        `${device.height}`.includes(query) ||
        (device.brand?.toLowerCase().includes(query) ?? false)
      );
    });
  }, [activeCategory, search, showFavoritesOnly, favorites]);

  if (!isOpen) return null;

  const sidebarContent = (
    <aside
      aria-label="Device presets panel"
      className="flex h-full min-h-0 w-[276px] shrink-0 flex-col border-r border-border/80 bg-surface/95 backdrop-blur-xl"
    >
      {/* Mobile Drawer Header */}
      <div className="flex items-center justify-between border-b border-border/70 px-3.5 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-violet-400 to-rose-400" aria-hidden="true" />
          <span className="text-xs font-extrabold tracking-tight text-foreground">Pick a Device</span>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close device panel"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-muted/80 text-muted-foreground transition-colors hover:bg-rose-100 hover:text-rose-600 dark:hover:bg-rose-500/20"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile / Tablet View Mode Toggle (matches ViewportToolbar) */}
      <div className="border-b border-border/70 p-2.5 lg:hidden">
        <div className="grid grid-cols-2 gap-1 rounded-full bg-muted p-1">
          <button
            type="button"
            aria-pressed={viewMode === 'single'}
            onClick={() => onViewModeChange('single')}
            className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-full text-xs font-bold ${
              viewMode === 'single' ? 'bg-surface text-violet-700 shadow-sm dark:text-violet-200' : 'text-muted-foreground'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            Focus
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'compare'}
            onClick={() => onViewModeChange('compare')}
            className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-full text-xs font-bold ${
              viewMode === 'compare' ? 'bg-surface text-sky-700 shadow-sm dark:text-sky-200' : 'text-muted-foreground'
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
            Compare ({compareDevices.length})
          </button>
        </div>
      </div>

      {/* Compare Mode Curated Packs */}
      {viewMode === 'compare' && (
        <div className="border-b border-border/70 bg-gradient-to-br from-violet-50/60 via-sky-50/40 to-rose-50/40 p-3 dark:from-violet-500/10 dark:via-sky-500/10 dark:to-rose-500/10">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">
              Quick Sets
            </span>
            <span className="rounded-full bg-white/80 px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums text-violet-700 dark:bg-black/25 dark:text-violet-200">
              {compareDevices.length}/6 picked
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {COMPARE_PACKS.map((pack) => (
              <button
                key={pack.id}
                type="button"
                onClick={() => onApplyComparePack(pack.deviceKeys, pack.label)}
                title={pack.description}
                className="flex items-center gap-1.5 rounded-xl border border-border/70 bg-surface/90 px-2.5 py-2 text-left text-[11px] font-bold text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700 dark:hover:text-violet-200"
              >
                <span className="flex shrink-0 -space-x-1" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-violet-400" />
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="truncate">{pack.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Friendly Search Bar */}
      <div className="p-3 pb-2.5">
        <label htmlFor="device-sidebar-search" className="sr-only">
          Search devices by name or width
        </label>
        <div className="flex h-9 items-center gap-2 rounded-full border border-border bg-background/90 px-3 transition-all focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-200/35 dark:focus-within:border-violet-400/50">
          <Search className="h-3.5 w-3.5 shrink-0 text-violet-500" aria-hidden="true" />
          <input
            id="device-sidebar-search"
            type="text"
            placeholder="Find iPhone, iPad, 1440..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-full w-full bg-transparent text-xs font-medium text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-none"
          />
          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearch('')}
              className="rounded-full p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Colorful Soft Pastel Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5 px-3 pb-3">
        <button
          type="button"
          onClick={() => {
            setShowFavoritesOnly(true);
            setSearch('');
          }}
          className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-bold transition-all ${
            showFavoritesOnly
              ? 'bg-amber-400 text-amber-950 shadow-sm shadow-amber-400/30'
              : 'bg-yellow-50 text-amber-800 hover:bg-yellow-100 dark:bg-yellow-500/15 dark:text-yellow-200'
          }`}
        >
          <Star className={`h-3 w-3 ${showFavoritesOnly ? 'fill-current' : ''}`} aria-hidden="true" />
          Saved
          <span className="font-mono text-[10px] opacity-80">{favorites.length}</span>
        </button>

        {categoryEntries.map(([categoryName, { devices }]) => {
          const isSelected = !showFavoritesOnly && activeCategory === categoryName && !search.trim();
          const pastel = CATEGORY_PASTELS[categoryName];
          return (
            <button
              key={categoryName}
              type="button"
              onClick={() => {
                setShowFavoritesOnly(false);
                setSearch('');
                onSelectCategory(categoryName);
              }}
              className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-bold transition-all ${
                isSelected ? pastel.activeBg : `${pastel.softBg} text-foreground/85`
              }`}
            >
              <span>{categoryName}</span>
              <span
                className={`rounded-full px-1 font-mono text-[9.5px] tabular-nums ${
                  isSelected ? 'bg-white/25 text-white' : 'opacity-65'
                }`}
              >
                {devices.length}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            setShowFavoritesOnly(false);
            setSearch('');
            onSelectCategory('Custom');
          }}
          className={`inline-flex h-7 items-center rounded-full px-2.5 text-[11px] font-bold transition-all ${
            !showFavoritesOnly && activeCategory === 'Custom'
              ? CATEGORY_PASTELS.Custom.activeBg
              : `${CATEGORY_PASTELS.Custom.softBg} text-foreground/85`
          }`}
        >
          Custom
        </button>
      </div>

      {/* Main Scrollable Device List */}
      <div className="studio-scroll min-h-0 flex-1 overflow-y-auto border-t border-border/70 px-2.5 py-2.5">
        {!showFavoritesOnly && activeCategory === 'Custom' && !search.trim() ? (
          <div className="space-y-4 p-1">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label
                  htmlFor="sidebar-custom-w"
                  className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground"
                >
                  Width (px)
                </label>
                <input
                  id="sidebar-custom-w"
                  type="number"
                  min={280}
                  max={5120}
                  value={customWidth}
                  onChange={(event) => onCustomWidthChange(event.target.value)}
                  className="h-9 w-full rounded-xl border border-border bg-background px-3 font-mono text-xs font-bold tabular-nums text-foreground outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-200/35"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="sidebar-custom-h"
                  className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground"
                >
                  Height (px)
                </label>
                <input
                  id="sidebar-custom-h"
                  type="number"
                  min={320}
                  max={3200}
                  value={customHeight}
                  onChange={(event) => onCustomHeightChange(event.target.value)}
                  className="h-9 w-full rounded-xl border border-border bg-background px-3 font-mono text-xs font-bold tabular-nums text-foreground outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-200/35"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">
                Popular sizes
              </div>
              <div className="grid grid-cols-2 gap-2">
                {QUICK_CUSTOM_SIZES.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      onCustomWidthChange(String(preset.w));
                      onCustomHeightChange(String(preset.h));
                    }}
                    className={`rounded-2xl px-3 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:shadow-sm ${preset.cls}`}
                  >
                    <div className="text-[11px] font-bold">{preset.label}</div>
                    <div className="font-mono text-[10px] tabular-nums opacity-80">
                      {preset.w}×{preset.h}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : filteredDevices.length === 0 ? (
          <div className="px-3 py-10 text-center">
            <p className="text-xs font-semibold text-muted-foreground">
              {showFavoritesOnly ? 'Star your favorite screens to keep them handy here.' : 'No matching devices found.'}
            </p>
            {(search || showFavoritesOnly) && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setShowFavoritesOnly(false);
                }}
                className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-full bg-violet-100 px-3 text-[11px] font-bold text-violet-700 hover:bg-violet-200 dark:bg-violet-500/20 dark:text-violet-200"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset filter
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-1">
            {filteredDevices.map(([key, device]) => {
              const isSelected = viewMode === 'single' && activeSize === key;
              const isInCompare = compareDevices.includes(key);
              const isFavorite = favorites.includes(key);
              const bp = getBreakpointInfo(device.width);
              const pastel = CATEGORY_PASTELS[device.category];
              const maxDim = Math.max(device.width, device.height);
              const miniW = Math.max(8, Math.round((device.width / maxDim) * 18));
              const miniH = Math.max(8, Math.round((device.height / maxDim) * 18));

              return (
                <div
                  key={key}
                  className={`group flex items-center gap-1 rounded-2xl pr-1.5 transition-all ${
                    isSelected
                      ? `${pastel.softBg} ring-2 ring-inset ring-current/10`
                      : isInCompare && viewMode === 'compare'
                        ? 'bg-sky-50/90 ring-1 ring-inset ring-sky-200 dark:bg-sky-500/15 dark:ring-sky-400/30'
                        : 'hover:bg-muted/65'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (viewMode === 'compare') onToggleCompareDevice(key);
                      else onSelectDevice(key);
                    }}
                    className="flex min-w-0 flex-1 items-center gap-2.5 px-2.5 py-2 text-left"
                  >
                    {viewMode === 'compare' ? (
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border transition-all ${
                          isInCompare
                            ? 'border-sky-500 bg-sky-500 text-white shadow-sm'
                            : 'border-border bg-surface'
                        }`}
                        aria-hidden="true"
                      >
                        {isInCompare && <Check className="h-3 w-3" />}
                      </span>
                    ) : (
                      <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${pastel.iconBg}`}>
                        <span
                          aria-hidden="true"
                          className="rounded-[3px] border-[1.75px] border-current bg-white/60 dark:bg-black/20"
                          style={{ width: `${miniW}px`, height: `${miniH}px` }}
                        />
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold text-foreground">{device.label}</div>
                      <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] tabular-nums text-muted-foreground">
                        <span>
                          {device.width}×{device.height}
                        </span>
                        <span
                          className={`rounded-full border px-1.5 py-0 font-sans text-[9px] font-bold ${bp.badgeClass}`}
                        >
                          {getFriendlyBreakpointLabel(device.width)}
                        </span>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    aria-label={isFavorite ? `Remove ${device.label} from saved` : `Save ${device.label}`}
                    onClick={() => onToggleFavorite(key)}
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all ${
                      isFavorite
                        ? 'text-amber-500 opacity-100 hover:bg-amber-100 dark:hover:bg-amber-500/20'
                        : 'text-muted-foreground opacity-0 hover:bg-muted hover:text-amber-500 group-hover:opacity-100 focus-visible:opacity-100'
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Friendly Footer Tip */}
      <div className="border-t border-border/70 bg-muted/35 px-3.5 py-2.5 text-[11px] font-medium text-muted-foreground">
        {viewMode === 'compare'
          ? 'Tip: Click any card’s expand button to focus on it.'
          : 'Tip: Drag the right or bottom frame handle to resize.'}
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop inline rail */}
      <div className="hidden h-full min-h-0 shrink-0 lg:flex">{sidebarContent}</div>

      {/* Mobile / Tablet full-height slide-over drawer */}
      <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Device selector">
        <button
          type="button"
          aria-label="Close device drawer backdrop"
          onClick={onCloseMobile}
          className="flex-1 bg-indigo-950/25 backdrop-blur-[3px] dark:bg-black/50"
        />
        <div className="order-first h-full shadow-2xl">{sidebarContent}</div>
      </div>
    </>
  );
}
