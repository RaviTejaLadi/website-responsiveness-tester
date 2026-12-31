import {
  AppWindow,
  Columns2,
  ExternalLink,
  Home,
  Magnet,
  Minus,
  Monitor,
  Plus,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Ruler,
  Share2,
  Smartphone,
  Square,
} from 'lucide-react';
import { COMPARE_PACKS, getBreakpointInfo } from '@/utils/breakpoints';
import { getFriendlyBreakpointLabel } from '@/utils/pastels';
import { isDemoUrl } from '@/utils/url';
import type { FrameStyle, Orientation, ViewMode } from '@/types/studio';

interface ViewportToolbarProps {
  viewMode: ViewMode;
  originalUrl: string;
  deviceLabel: string;
  width: number;
  height: number;
  dpr?: number;
  orientation: Orientation;
  isManualResize: boolean;
  frameStyle: FrameStyle;
  zoomMode: 'fit' | number;
  effectiveScale: number;
  showRulers: boolean;
  snapToBreakpoints: boolean;
  compareZoom: 'fit' | number;
  onViewModeChange: (mode: ViewMode) => void;
  onWidthChange: (nextWidth: number) => void;
  onHeightChange: (nextHeight: number) => void;
  onToggleOrientation: () => void;
  onResetManualResize: () => void;
  onFrameStyleChange: (style: FrameStyle) => void;
  onZoomChange: (zoom: 'fit' | number) => void;
  onCompareZoomChange: (zoom: 'fit' | number) => void;
  onToggleRulers: () => void;
  onToggleSnap: () => void;
  onApplyComparePack: (deviceKeys: string[], label: string) => void;
  onReload: () => void;
  onShare: () => void;
  onGoHome: () => void;
}

const FRAME_OPTIONS: { id: FrameStyle; label: string; icon: typeof Smartphone }[] = [
  { id: 'device', label: 'Bezel', icon: Smartphone },
  { id: 'browser', label: 'Browser', icon: AppWindow },
  { id: 'minimal', label: 'Clean', icon: Square },
];

export function ViewportToolbar({
  viewMode,
  originalUrl,
  deviceLabel,
  width,
  height,
  orientation,
  isManualResize,
  frameStyle,
  zoomMode,
  effectiveScale,
  showRulers,
  snapToBreakpoints,
  compareZoom,
  onViewModeChange,
  onWidthChange,
  onHeightChange,
  onToggleOrientation,
  onResetManualResize,
  onFrameStyleChange,
  onZoomChange,
  onCompareZoomChange,
  onToggleRulers,
  onToggleSnap,
  onApplyComparePack,
  onReload,
  onShare,
  onGoHome,
}: ViewportToolbarProps) {
  const bp = getBreakpointInfo(width);
  const scalePercent = Math.round(effectiveScale * 100);

  const stepZoom = (delta: number) => {
    const base = zoomMode === 'fit' ? scalePercent : Math.round(zoomMode * 100);
    const next = Math.max(25, Math.min(150, Math.round((base + delta) / 5) * 5));
    onZoomChange(next / 100);
  };

  return (
    <div className="shrink-0 border-b border-border/80 bg-surface/85 px-3 py-2 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-2 xl:flex-nowrap">
        {viewMode === 'single' ? (
          <div className="flex flex-wrap items-center gap-1.5 xl:flex-nowrap">
            {/* Quick Focus/Compare toggle below lg (since topbar shows it on lg+) */}
            <div className="flex shrink-0 items-center rounded-full border border-border bg-muted/80 p-0.5 lg:hidden">
              <button
                type="button"
                aria-label="Focus mode"
                aria-pressed={true}
                onClick={() => onViewModeChange('single')}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-surface text-violet-600 shadow-sm"
              >
                <Monitor className="h-3 w-3" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Compare mode"
                aria-pressed={false}
                onClick={() => onViewModeChange('compare')}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground"
              >
                <Columns2 className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            {/* Active Device Name + Soft Pastel Breakpoint Chip */}
            <span className="max-w-[140px] truncate text-xs font-extrabold text-foreground xl:max-w-[175px]">
              {deviceLabel}
            </span>
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${bp.badgeClass}`}
              title={`Tailwind breakpoint ${bp.name} (${bp.rangeLabel})`}
            >
              <span>{getFriendlyBreakpointLabel(width)}</span>
              <span className="font-mono opacity-75">{bp.name}</span>
            </span>

            {/* Inline Editable W × H Pill */}
            <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-background/90 px-2 py-0.5 font-mono text-xs tabular-nums">
              <label htmlFor="toolbar-width" className="sr-only">
                Viewport width
              </label>
              <input
                id="toolbar-width"
                type="number"
                min={280}
                max={5120}
                value={width}
                onChange={(event) => {
                  const val = Number.parseInt(event.target.value, 10);
                  if (Number.isFinite(val)) onWidthChange(Math.max(280, Math.min(5120, val)));
                }}
                className="h-6 w-[44px] bg-transparent text-center font-bold text-foreground outline-none focus:text-brand"
              />
              <span className="text-muted-foreground">×</span>
              <label htmlFor="toolbar-height" className="sr-only">
                Viewport height
              </label>
              <input
                id="toolbar-height"
                type="number"
                min={320}
                max={3200}
                value={height}
                onChange={(event) => {
                  const val = Number.parseInt(event.target.value, 10);
                  if (Number.isFinite(val)) onHeightChange(Math.max(320, Math.min(3200, val)));
                }}
                className="h-6 w-[44px] bg-transparent text-center font-bold text-foreground outline-none focus:text-brand"
              />
            </div>

            {isManualResize && (
              <button
                type="button"
                onClick={onResetManualResize}
                title="Reset to preset size"
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-amber-200 bg-amber-100 px-2.5 text-[11px] font-bold text-amber-800 hover:bg-amber-200 dark:border-amber-400/30 dark:bg-amber-500/20 dark:text-amber-200"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            )}

            <button
              type="button"
              onClick={onToggleOrientation}
              title={`Rotate to ${orientation === 'portrait' ? 'landscape' : 'portrait'} (R)`}
              aria-label={`Rotate to ${orientation === 'portrait' ? 'landscape' : 'portrait'}`}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 text-xs font-semibold text-foreground transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 dark:hover:bg-sky-500/15 dark:hover:text-sky-200"
            >
              <RotateCw className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
              <span className="hidden capitalize 2xl:inline">{orientation}</span>
            </button>

            <div role="group" aria-label="Frame style" className="flex shrink-0 items-center rounded-full border border-border bg-muted/75 p-0.5">
              {FRAME_OPTIONS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={frameStyle === id}
                  onClick={() => onFrameStyleChange(id)}
                  title={`${label} frame (F)`}
                  className={`inline-flex h-6 items-center gap-1 rounded-full px-2.5 text-[11px] font-bold transition-all ${
                    frameStyle === id
                      ? 'bg-surface text-violet-700 shadow-sm dark:text-violet-200'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-3 w-3" aria-hidden="true" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-pressed={showRulers}
              onClick={onToggleRulers}
              title="Toggle breakpoint ruler (M)"
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                showRulers
                  ? 'border-emerald-200 bg-emerald-100 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/20 dark:text-emerald-200'
                  : 'border-border bg-surface text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-pressed={snapToBreakpoints}
              onClick={onToggleSnap}
              title="Snap to breakpoints while dragging"
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                snapToBreakpoints
                  ? 'border-rose-200 bg-rose-100 text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/20 dark:text-rose-200'
                  : 'border-border bg-surface text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Magnet className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2 xl:flex-nowrap">
            {/* Quick Focus/Compare toggle below lg */}
            <div className="flex shrink-0 items-center rounded-full border border-border bg-muted/80 p-0.5 lg:hidden">
              <button
                type="button"
                aria-label="Focus mode"
                aria-pressed={false}
                onClick={() => onViewModeChange('single')}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground"
              >
                <Monitor className="h-3 w-3" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Compare mode"
                aria-pressed={true}
                onClick={() => onViewModeChange('compare')}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-surface text-sky-600 shadow-sm"
              >
                <Columns2 className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            <span className="shrink-0 text-xs font-extrabold text-foreground">Compare Wall</span>
            <div className="flex shrink-0 items-center gap-1">
              {COMPARE_PACKS.map((pack, idx) => {
                const chipCls = [
                  'bg-violet-50 text-violet-700 hover:bg-violet-100 dark:bg-violet-500/15 dark:text-violet-200',
                  'bg-sky-50 text-sky-700 hover:bg-sky-100 dark:bg-sky-500/15 dark:text-sky-200',
                  'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-200',
                  'bg-orange-50 text-orange-700 hover:bg-orange-100 dark:bg-orange-500/15 dark:text-orange-200',
                ][idx % 4];
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => onApplyComparePack(pack.deviceKeys, pack.label)}
                    className={`inline-flex h-7 shrink-0 items-center rounded-full px-3 text-[11px] font-bold transition-colors ${chipCls}`}
                  >
                    {pack.label}
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-muted/75 p-0.5">
              {(['fit', 0.35, 0.5, 0.65, 0.8] as const).map((preset) => {
                const isActive = compareZoom === preset;
                return (
                  <button
                    key={String(preset)}
                    type="button"
                    onClick={() => onCompareZoomChange(preset)}
                    className={`rounded-full px-2.5 py-1 font-mono text-[10.5px] font-bold transition-all ${
                      isActive
                        ? 'bg-surface text-violet-700 shadow-sm dark:text-violet-200'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {preset === 'fit' ? 'Fit' : `${Math.round(preset * 100)}%`}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Right Utility Cluster */}
        <div className="flex shrink-0 items-center gap-1.5">
          {viewMode === 'single' && (
            <div className="hidden shrink-0 items-center gap-0.5 rounded-full border border-border bg-surface p-0.5 sm:flex">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => stepZoom(-10)}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <Minus className="h-3 w-3" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onZoomChange(zoomMode === 'fit' ? 1 : 'fit')}
                title="Toggle Auto-fit / 100%"
                className="min-w-[54px] rounded-full px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums text-foreground hover:bg-muted"
              >
                {zoomMode === 'fit' ? `Fit ${scalePercent}%` : `${scalePercent}%`}
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => stepZoom(10)}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onShare}
            title="Copy shareable preview link"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 text-xs font-bold text-violet-700 transition-colors hover:bg-violet-100 dark:border-violet-400/25 dark:bg-violet-500/20 dark:text-violet-200"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">Share</span>
          </button>

          <button
            type="button"
            onClick={onReload}
            title="Reload preview (L)"
            aria-label="Reload preview"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-emerald-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-500/15"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {!isDemoUrl(originalUrl) && (
            <button
              type="button"
              onClick={() => window.open(originalUrl, '_blank', 'noopener,noreferrer')}
              title="Open original site in new tab"
              aria-label="Open original site in new tab"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-sky-600 transition-colors hover:border-sky-200 hover:bg-sky-50 dark:text-sky-300 dark:hover:bg-sky-500/15"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={onGoHome}
            title="Back to home"
            aria-label="Back to home"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
