import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { DeviceFrame } from './DeviceFrame';
import type { DeviceCategory } from '@/types/IScreenSizes';
import type { FrameStyle, Orientation, ProxyMode, ResizeMode } from '@/types/studio';
import { TAILWIND_BREAKPOINTS, formatAspectRatio, getBreakpointInfo, snapWidth } from '@/utils/breakpoints';
import { getTotalOuterSize } from '@/utils/frameMetrics';
import { getCategoryPastel } from '@/utils/pastels';

interface SingleViewportStageProps {
  originalUrl: string;
  previewUrl: string;
  width: number;
  height: number;
  category: DeviceCategory;
  orientation: Orientation;
  frameStyle: FrameStyle;
  proxyMode: ProxyMode;
  showRulers: boolean;
  snapToBreakpoints: boolean;
  zoomMode: 'fit' | number;
  reloadToken: number;
  onEffectiveScaleChange: (scale: number) => void;
  onResize: (width: number, height: number) => void;
  onSelectBreakpointWidth: (width: number) => void;
  onReload: () => void;
  onTryProxy: () => void;
  onLoadDemo: () => void;
}

const RULER_PRESETS = [
  { label: 'Phone 375', width: 375, bp: 'base' },
  { label: 'sm 640', width: 640, bp: 'sm' },
  { label: 'md 768', width: 768, bp: 'md' },
  { label: 'lg 1024', width: 1024, bp: 'lg' },
  { label: 'xl 1280', width: 1280, bp: 'xl' },
  { label: '2xl 1536', width: 1536, bp: '2xl' },
  { label: 'Wide 1920', width: 1920, bp: '2xl' },
];

export function SingleViewportStage({
  originalUrl,
  previewUrl,
  width,
  height,
  category,
  orientation,
  frameStyle,
  proxyMode,
  showRulers,
  snapToBreakpoints,
  zoomMode,
  reloadToken,
  onEffectiveScaleChange,
  onResize,
  onSelectBreakpointWidth,
  onReload,
  onTryProxy,
  onLoadDemo,
}: SingleViewportStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ width: 1024, height: 700 });
  const [resizeMode, setResizeMode] = useState<ResizeMode | null>(null);
  const [snappedTarget, setSnappedTarget] = useState<number | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startWidth: number;
    startHeight: number;
    scale: number;
    mode: ResizeMode;
  } | null>(null);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const update = () => {
      const rect = node.getBoundingClientRect();
      setStageSize({ width: rect.width, height: rect.height });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  const outer = getTotalOuterSize(width, height, frameStyle, category, orientation);
  const horizontalPad = stageSize.width < 640 ? 52 : 112;
  const verticalPad = showRulers ? 172 : 128;
  const availableW = Math.max(220, stageSize.width - horizontalPad);
  const availableH = Math.max(220, stageSize.height - verticalPad);

  const fitScale = Math.min(1, availableW / outer.width, availableH / outer.height);
  const effectiveScale = zoomMode === 'fit' ? Math.max(0.2, fitScale) : zoomMode;

  useEffect(() => {
    onEffectiveScaleChange(effectiveScale);
  }, [effectiveScale, onEffectiveScaleChange]);

  const scaledW = Math.round(outer.width * effectiveScale);
  const scaledH = Math.round(outer.height * effectiveScale);
  const activeBp = getBreakpointInfo(width);
  const categoryPastel = getCategoryPastel(category);

  const beginResize = (mode: ResizeMode, event: ReactPointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    document.body.classList.add('studio-resizing');
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startWidth: width,
      startHeight: height,
      scale: effectiveScale || 1,
      mode,
    };
    setResizeMode(mode);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const multiplier = drag.mode === 'width' || drag.mode === 'both' ? 1 : 0;
    const deltaX = ((event.clientX - drag.startX) / drag.scale) * multiplier;
    const deltaY = (event.clientY - drag.startY) / drag.scale;

    let nextW = drag.startWidth;
    let nextH = drag.startHeight;

    if (drag.mode === 'width' || drag.mode === 'both') {
      const rawW = Math.max(280, Math.min(5120, Math.round(drag.startWidth + deltaX)));
      if (snapToBreakpoints) {
        const snapped = snapWidth(rawW, 12);
        setSnappedTarget(snapped !== rawW ? snapped : null);
        nextW = snapped;
      } else {
        setSnappedTarget(null);
        nextW = rawW;
      }
    }

    if (drag.mode === 'height' || drag.mode === 'both') {
      nextH = Math.max(320, Math.min(3200, Math.round(drag.startHeight + deltaY)));
    }

    onResize(nextW, nextH);
  };

  const endResize = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    document.body.classList.remove('studio-resizing');
    dragRef.current = null;
    setResizeMode(null);
    setSnappedTarget(null);
  };

  return (
    <div ref={stageRef} className="studio-scroll studio-dot-grid relative min-h-0 flex-1 overflow-auto">
      {/* Colorful Breakpoint Ruler Strip */}
      {showRulers && (
        <div className="no-scrollbar sticky left-0 top-0 z-20 flex items-center justify-start gap-1.5 overflow-x-auto border-b border-border/70 bg-surface/80 px-3 py-2 backdrop-blur-md sm:justify-center">
          <span className="mr-1 shrink-0 text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">
            Jump to
          </span>
          {RULER_PRESETS.map((item) => {
            const isExact = width === item.width;
            const info = TAILWIND_BREAKPOINTS.find((b) => b.name === item.bp);
            return (
              <button
                key={item.width}
                type="button"
                onClick={() => onSelectBreakpointWidth(item.width)}
                className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold tabular-nums transition-all ${
                  isExact
                    ? `${info?.badgeClass ?? 'border-violet-300 bg-violet-100 text-violet-800'} shadow-sm ring-1 ring-inset ring-current/25`
                    : 'border-border/80 bg-surface/90 text-muted-foreground hover:border-violet-200 hover:text-foreground'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Artboard Stage with Dynamic Pastel Category Glow */}
      <div
        className="flex min-h-[calc(100%-40px)] items-start justify-center px-6 pb-8 pt-5 sm:px-10"
        style={{
          backgroundImage: `radial-gradient(ellipse 46% 42% at 50% 44%, ${categoryPastel.glowColor}, transparent 72%)`,
        }}
      >
        <div className="relative flex flex-col items-center">
          {/* Live Dimension HUD Pill */}
          <div
            aria-live="polite"
            className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] font-bold tabular-nums shadow-sm transition-all ${
              resizeMode
                ? 'pastel-brand-gradient scale-105 border-transparent text-white shadow-glow'
                : 'border-white/90 bg-surface/90 text-muted-foreground dark:border-border'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${resizeMode ? 'bg-white' : ''}`}
              style={resizeMode ? undefined : { background: categoryPastel.dotColor }}
              aria-hidden="true"
            />
            <span className={resizeMode ? 'text-white' : 'text-foreground'}>
              {width} × {height}
            </span>
            <span className="opacity-45">·</span>
            <span>{activeBp.name}</span>
            <span className="opacity-45">·</span>
            <span>{formatAspectRatio(width, height)}</span>
            {snappedTarget !== null && (
              <span className="rounded-full bg-white/25 px-2 py-0 text-[10px]">SNAP {snappedTarget}</span>
            )}
          </div>

          {/* Scaled Hardware Frame */}
          <div className="relative" style={{ width: `${scaledW}px`, height: `${scaledH}px` }}>
            <div
              className="origin-top-left"
              style={{
                width: `${outer.width}px`,
                height: `${outer.height}px`,
                transform: `scale(${effectiveScale})`,
              }}
            >
              <DeviceFrame
                originalUrl={originalUrl}
                previewUrl={previewUrl}
                width={width}
                height={height}
                category={category}
                orientation={orientation}
                frameStyle={frameStyle}
                proxyMode={proxyMode}
                reloadToken={reloadToken}
                onReload={onReload}
                onTryProxy={onTryProxy}
                onLoadDemo={onLoadDemo}
              />
            </div>

            {/* Right Edge Handle */}
            <button
              type="button"
              aria-label="Drag to resize viewport width"
              title="Drag to resize width"
              onPointerDown={(e) => beginResize('width', e)}
              onPointerMove={handlePointerMove}
              onPointerUp={endResize}
              onPointerCancel={endResize}
              className={`group absolute -right-5 top-1/2 z-30 flex h-20 w-4 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center rounded-full border transition-all ${
                resizeMode === 'width'
                  ? 'pastel-brand-gradient border-transparent shadow-glow'
                  : 'border-border bg-surface/95 shadow-sm hover:border-violet-300 hover:bg-violet-50 dark:hover:bg-violet-500/20'
              }`}
            >
              <span
                className={`h-8 w-[2.5px] rounded-full transition-colors ${
                  resizeMode === 'width' ? 'bg-white' : 'bg-violet-300 group-hover:bg-violet-500'
                }`}
              />
            </button>

            {/* Bottom Edge Handle */}
            <button
              type="button"
              aria-label="Drag to resize viewport height"
              title="Drag to resize height"
              onPointerDown={(e) => beginResize('height', e)}
              onPointerMove={handlePointerMove}
              onPointerUp={endResize}
              onPointerCancel={endResize}
              className={`group absolute -bottom-5 left-1/2 z-30 flex h-4 w-20 -translate-x-1/2 cursor-ns-resize touch-none items-center justify-center rounded-full border transition-all ${
                resizeMode === 'height'
                  ? 'pastel-brand-gradient border-transparent shadow-glow'
                  : 'border-border bg-surface/95 shadow-sm hover:border-sky-300 hover:bg-sky-50 dark:hover:bg-sky-500/20'
              }`}
            >
              <span
                className={`h-[2.5px] w-8 rounded-full transition-colors ${
                  resizeMode === 'height' ? 'bg-white' : 'bg-sky-300 group-hover:bg-sky-500'
                }`}
              />
            </button>

            {/* Bottom-Right Corner Handle */}
            <button
              type="button"
              aria-label="Drag to resize width and height"
              title="Drag to resize width & height"
              onPointerDown={(e) => beginResize('both', e)}
              onPointerMove={handlePointerMove}
              onPointerUp={endResize}
              onPointerCancel={endResize}
              className={`group absolute -bottom-5 -right-5 z-30 flex h-7 w-7 cursor-nwse-resize touch-none items-center justify-center rounded-full border transition-all ${
                resizeMode === 'both'
                  ? 'pastel-brand-gradient scale-110 border-transparent shadow-glow'
                  : 'border-border bg-surface/95 shadow-sm hover:border-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/20'
              }`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-br-[3px] border-b-2 border-r-2 transition-colors ${
                  resizeMode === 'both' ? 'border-white' : 'border-rose-400 group-hover:border-rose-600'
                }`}
              />
            </button>
          </div>

          <p className="mt-7 text-center text-[11px] font-medium text-muted-foreground">
            Showing at{' '}
            <span className="font-mono font-bold tabular-nums text-foreground">
              {Math.round(effectiveScale * 100)}%
            </span>{' '}
            scale · Pull the soft edge handles to resize smoothly
          </p>
        </div>
      </div>
    </div>
  );
}
