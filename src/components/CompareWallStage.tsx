import { useState } from 'react';
import { Maximize2, RefreshCw, RotateCw, X } from 'lucide-react';
import { DeviceFrame } from './DeviceFrame';
import { screenSizes } from '@/utils/screenSizes';
import { getBreakpointInfo } from '@/utils/breakpoints';
import { getTotalOuterSize } from '@/utils/frameMetrics';
import { CATEGORY_PASTELS, getFriendlyBreakpointLabel } from '@/utils/pastels';
import type { FrameStyle, Orientation, ProxyMode } from '@/types/studio';

interface CompareWallStageProps {
  deviceKeys: string[];
  originalUrl: string;
  previewUrl: string;
  frameStyle: FrameStyle;
  proxyMode: ProxyMode;
  compareZoom: 'fit' | number;
  reloadToken: number;
  onFocusDevice: (deviceKey: string) => void;
  onRemoveDevice: (deviceKey: string) => void;
  onReloadAll: () => void;
  onTryProxy: () => void;
  onLoadDemo: () => void;
}

export function CompareWallStage({
  deviceKeys,
  originalUrl,
  previewUrl,
  frameStyle,
  proxyMode,
  compareZoom,
  reloadToken,
  onFocusDevice,
  onRemoveDevice,
  onReloadAll,
  onTryProxy,
  onLoadDemo,
}: CompareWallStageProps) {
  const [orientations, setOrientations] = useState<Record<string, Orientation>>({});
  const [cardReloadTokens, setCardReloadTokens] = useState<Record<string, number>>({});

  const toggleCardOrientation = (key: string) => {
    setOrientations((prev) => ({
      ...prev,
      [key]: prev[key] === 'landscape' ? 'portrait' : 'landscape',
    }));
  };

  const reloadCard = (key: string) => {
    setCardReloadTokens((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
  };

  const validEntries = deviceKeys
    .map((key) => [key, screenSizes[key]] as const)
    .filter((entry): entry is [string, (typeof screenSizes)[string]] => Boolean(entry[1]));

  return (
    <div className="studio-scroll studio-dot-grid relative min-h-0 flex-1 overflow-auto p-4 sm:p-6">
      {validEntries.length === 0 ? (
        <div className="flex h-full min-h-[320px] items-center justify-center">
          <div className="pastel-card-shadow max-w-sm rounded-3xl border border-border bg-surface/90 p-7 text-center backdrop-blur">
            <h2 className="text-sm font-extrabold text-foreground">Pick screens to compare</h2>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Choose a quick set from the toolbar above or check any devices in the Devices panel.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-start justify-center gap-6 pb-10">
          {validEntries.map(([key, device]) => {
            const orientation: Orientation = orientations[key] ?? 'portrait';
            const width = orientation === 'landscape' ? device.height : device.width;
            const height = orientation === 'landscape' ? device.width : device.height;
            const bp = getBreakpointInfo(width);
            const pastel = CATEGORY_PASTELS[device.category];
            const outer = getTotalOuterSize(width, height, frameStyle, device.category, orientation);

            const autoScale =
              device.category === 'Mobile'
                ? 0.56
                : device.category === 'Tablet'
                  ? 0.42
                  : device.category === 'Laptop'
                    ? 0.34
                    : 0.28;
            const scale = compareZoom === 'fit' ? autoScale : compareZoom;
            const scaledW = Math.round(outer.width * scale);
            const scaledH = Math.round(outer.height * scale);
            const Icon = device.icon;

            return (
              <section
                key={key}
                aria-label={`${device.label} preview`}
                className="pastel-card-shadow relative flex max-w-full flex-col overflow-hidden rounded-3xl border border-white/90 bg-surface/85 backdrop-blur-xl dark:border-border"
              >
                {/* Soft Pastel Category Accent Bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${pastel.topBarClass}`} aria-hidden="true" />

                <div className="p-3.5">
                  {/* Friendly Card Header */}
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${pastel.iconBg}`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="truncate text-xs font-extrabold text-foreground">{device.label}</span>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0 text-[9.5px] font-bold ${bp.badgeClass}`}
                      >
                        {getFriendlyBreakpointLabel(width)}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => toggleCardOrientation(key)}
                        title="Rotate device"
                        aria-label={`Rotate ${device.label}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-sky-50 hover:text-sky-600 dark:hover:bg-sky-500/15"
                      >
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => reloadCard(key)}
                        title="Reload frame"
                        aria-label={`Reload ${device.label}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-emerald-500/15"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onFocusDevice(key)}
                        title="Open in Focus mode"
                        aria-label={`Focus ${device.label}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-violet-50 hover:text-violet-600 dark:hover:bg-violet-500/15"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      {validEntries.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onRemoveDevice(key)}
                          title="Remove from compare"
                          aria-label={`Remove ${device.label} from compare`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Scaled Preview Frame */}
                  <div className="overflow-x-auto no-scrollbar">
                    <div className="relative mx-auto" style={{ width: `${scaledW}px`, height: `${scaledH}px` }}>
                      <div
                        className="origin-top-left"
                        style={{
                          width: `${outer.width}px`,
                          height: `${outer.height}px`,
                          transform: `scale(${scale})`,
                        }}
                      >
                        <DeviceFrame
                          originalUrl={originalUrl}
                          previewUrl={previewUrl}
                          width={width}
                          height={height}
                          category={device.category}
                          orientation={orientation}
                          frameStyle={frameStyle}
                          proxyMode={proxyMode}
                          reloadToken={reloadToken + (cardReloadTokens[key] ?? 0)}
                          onReload={onReloadAll}
                          onTryProxy={onTryProxy}
                          onLoadDemo={onLoadDemo}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Footer Dimensions */}
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10.5px] font-medium tabular-nums text-muted-foreground">
                    <span>
                      {width} × {height}px
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${pastel.badgeClass}`}>
                      {Math.round(scale * 100)}%
                    </span>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
