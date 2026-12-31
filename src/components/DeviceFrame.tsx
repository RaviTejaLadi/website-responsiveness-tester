import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ExternalLink, Lock, RefreshCw, Shield, Sparkles } from 'lucide-react';
import type { DeviceCategory } from '@/types/IScreenSizes';
import type { FrameStyle, Orientation, ProxyMode } from '@/types/studio';
import { formatDisplayUrl, isDemoUrl, isSecureUrl } from '@/utils/url';
import { buildDemoSiteHtml } from '@/utils/demoSite';
import { useTheme } from '@/hooks/useTheme';

interface DeviceFrameProps {
  originalUrl: string;
  previewUrl: string;
  width: number;
  height: number;
  category: DeviceCategory;
  orientation: Orientation;
  frameStyle: FrameStyle;
  proxyMode: ProxyMode;
  reloadToken: number;
  onReload: () => void;
  onTryProxy: () => void;
  onLoadDemo: () => void;
}

export function DeviceFrame({
  originalUrl,
  previewUrl,
  width,
  height,
  category,
  orientation,
  frameStyle,
  proxyMode,
  reloadToken,
  onReload,
  onTryProxy,
  onLoadDemo,
}: DeviceFrameProps) {
  const { theme } = useTheme();
  const isDemo = isDemoUrl(originalUrl);
  const [isLoading, setIsLoading] = useState(!isDemo);
  const [hasError, setHasError] = useState(false);
  const [slowNotice, setSlowNotice] = useState(false);

  const demoSrcDoc = useMemo(() => (isDemo ? buildDemoSiteHtml(theme) : ''), [isDemo, theme]);

  useEffect(() => {
    if (isDemo) {
      setIsLoading(false);
      setHasError(false);
      setSlowNotice(false);
      return;
    }
    setIsLoading(true);
    setHasError(false);
    setSlowNotice(false);

    const timer = window.setTimeout(() => {
      setIsLoading(false);
      setSlowNotice(true);
    }, 6500);

    return () => window.clearTimeout(timer);
  }, [previewUrl, reloadToken, isDemo]);

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
    setSlowNotice(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  const isMobilePortraitBezel = frameStyle === 'device' && category === 'Mobile' && orientation === 'portrait';

  const viewportContent = (
    <div
      className="relative overflow-hidden bg-surface"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        borderRadius:
          frameStyle === 'device'
            ? category === 'Mobile'
              ? isMobilePortraitBezel
                ? '0px'
                : '28px'
              : category === 'Tablet'
                ? '16px'
                : category === 'Laptop'
                  ? '10px 10px 0 0'
                  : '8px'
            : frameStyle === 'minimal'
              ? '8px'
              : '0 0 10px 10px',
      }}
    >
      {/* Top Indeterminate Progress Bar */}
      {isLoading && !isDemo && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30">
          <progress aria-label="Loading preview" className="studio-loader block w-full" />
        </div>
      )}

      {/* Actual Iframe (always mounted immediately so network request starts right away!) */}
      <iframe
        key={`${previewUrl}-${reloadToken}-${isDemo ? theme : 'ext'}`}
        src={isDemo ? undefined : previewUrl}
        srcDoc={isDemo ? demoSrcDoc : undefined}
        title={`Preview of ${formatDisplayUrl(originalUrl)} at ${width} by ${height} pixels`}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
        loading="eager"
        onLoad={handleLoad}
        onError={handleError}
        className="block h-full w-full border-0 bg-white dark:bg-zinc-950"
      />

      {/* Loading overlay (translucent so fast sites appear seamlessly) */}
      {isLoading && !isDemo && (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-surface/80 backdrop-blur-[2px]">
          <progress aria-label="Loading website" className="studio-ring" />
          <div className="text-center">
            <p className="text-xs font-semibold text-foreground">Loading preview...</p>
            <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">{formatDisplayUrl(originalUrl)}</p>
          </div>
        </div>
      )}

      {/* Error / Blocked-site recovery card */}
      {(hasError || slowNotice) && !isDemo && (
        <div className="absolute inset-x-3 bottom-3 z-30 mx-auto max-w-md rounded-xl border border-amber-500/35 bg-surface/95 p-3.5 text-left shadow-xl backdrop-blur">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <div className="min-w-0 flex-1 space-y-2">
              <div>
                <p className="text-xs font-bold text-foreground">
                  {hasError ? 'Preview blocked or failed to load' : 'Blank screen or taking too long?'}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                  Many production sites block embedding via <code>X-Frame-Options</code> or CSP{' '}
                  <code>frame-ancestors</code> headers.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={onTryProxy}
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-background px-2.5 text-[11px] font-semibold text-foreground hover:bg-accent"
                >
                  <Shield className="h-3 w-3" aria-hidden="true" />
                  {proxyMode === 'direct' ? 'Try Proxy' : 'Switch to Direct'}
                </button>
                <button
                  type="button"
                  onClick={() => window.open(originalUrl, '_blank', 'noopener,noreferrer')}
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-background px-2.5 text-[11px] font-semibold text-foreground hover:bg-accent"
                >
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  Open Tab
                </button>
                <button
                  type="button"
                  onClick={onLoadDemo}
                  className="inline-flex h-7 items-center gap-1 rounded-md bg-brand-soft px-2.5 text-[11px] font-semibold text-brand hover:bg-brand/20"
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Load Demo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSlowNotice(false);
                    setHasError(false);
                  }}
                  className="ml-auto inline-flex h-7 items-center px-2 text-[11px] text-muted-foreground hover:text-foreground"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Bare / Minimal Frame
  if (frameStyle === 'minimal') {
    return (
      <div className="relative rounded-[9px] border border-border bg-surface shadow-device dark:shadow-device-dark">
        {viewportContent}
      </div>
    );
  }

  // Browser Window Frame
  if (frameStyle === 'browser') {
    return (
      <div className="relative overflow-hidden rounded-[16px] border border-border bg-surface shadow-device dark:shadow-device-dark">
        <div className="flex h-10 items-center gap-3 border-b border-border/80 bg-gradient-to-r from-violet-50/80 via-sky-50/60 to-rose-50/60 px-3.5 dark:from-violet-500/10 dark:via-sky-500/10 dark:to-rose-500/10">
          <div className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-rose-300 ring-1 ring-rose-400/30" />
            <span className="h-3 w-3 rounded-full bg-amber-300 ring-1 ring-amber-400/30" />
            <span className="h-3 w-3 rounded-full bg-emerald-300 ring-1 ring-emerald-400/30" />
          </div>
          <div className="flex h-6 min-w-0 flex-1 items-center gap-1.5 rounded-full border border-border/70 bg-surface/95 px-3 font-mono text-[11px] text-muted-foreground shadow-sm">
            {isDemo ? (
              <Sparkles className="h-3 w-3 shrink-0 text-violet-500" aria-hidden="true" />
            ) : isSecureUrl(originalUrl) ? (
              <Lock className="h-3 w-3 shrink-0 text-emerald-500" aria-hidden="true" />
            ) : null}
            <span className="truncate">{formatDisplayUrl(originalUrl)}</span>
            {proxyMode !== 'direct' && !isDemo && (
              <span className="ml-auto shrink-0 rounded-full bg-amber-100 px-1.5 py-0 text-[9px] font-bold uppercase text-amber-800 dark:bg-amber-500/20 dark:text-amber-200">
                proxy
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onReload}
            aria-label="Reload frame"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-surface hover:text-foreground"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
        {viewportContent}
      </div>
    );
  }

  // Hardware Bezel Frame
  if (category === 'Mobile') {
    const isPortrait = orientation === 'portrait';
    return (
      <div className="relative">
        {/* Side hardware buttons */}
        {isPortrait && (
          <>
            <span aria-hidden="true" className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-zinc-500/70" />
            <span aria-hidden="true" className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l bg-zinc-500/70" />
            <span aria-hidden="true" className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-r bg-zinc-500/70" />
          </>
        )}
        <div
          className="device-metal-bezel relative rounded-[44px] shadow-device ring-1 ring-white/15 dark:shadow-device-dark"
          style={{
            padding: isPortrait ? '12px' : '12px 16px',
          }}
        >
          {isPortrait ? (
            <div className="overflow-hidden rounded-[32px] bg-surface">
              {/* Dedicated status bar & Dynamic Island ABOVE the iframe — never covers page headers */}
              <div
                aria-hidden="true"
                className="flex h-[38px] items-center justify-between bg-zinc-950 px-5 text-[11px] font-semibold text-white"
              >
                <span className="tabular-nums tracking-tight">9:41</span>
                <div className="flex h-[22px] w-[88px] items-center justify-end rounded-full bg-black pr-2.5 ring-1 ring-white/15">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-900 ring-1 ring-zinc-600/80" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="flex items-end gap-[1.5px]">
                    <span className="h-1.5 w-[2px] rounded-sm bg-white" />
                    <span className="h-2 w-[2px] rounded-sm bg-white" />
                    <span className="h-2.5 w-[2px] rounded-sm bg-white" />
                    <span className="h-3 w-[2px] rounded-sm bg-white/40" />
                  </span>
                  <span className="h-2.5 w-5 rounded-[3px] border border-white/60 p-[1.5px]">
                    <span className="block h-full w-3/4 rounded-[1px] bg-white" />
                  </span>
                </div>
              </div>
              {viewportContent}
              {/* Dedicated home indicator bar BELOW the iframe */}
              <div aria-hidden="true" className="flex h-[18px] items-center justify-center bg-zinc-950">
                <span className="h-1 w-28 rounded-full bg-white/40" />
              </div>
            </div>
          ) : (
            viewportContent
          )}
        </div>
      </div>
    );
  }

  if (category === 'Tablet') {
    return (
      <div className="device-metal-bezel relative rounded-[28px] p-[18px] shadow-device ring-1 ring-white/15 dark:shadow-device-dark">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[7px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-zinc-500/60"
        />
        {viewportContent}
      </div>
    );
  }

  if (category === 'Laptop') {
    return (
      <div
        className="relative flex flex-col items-center"
        style={{ width: `${width + 72}px` }}
      >
        <div className="device-metal-bezel relative rounded-t-[18px] px-[12px] pb-[10px] pt-[22px] shadow-device ring-1 ring-white/15 dark:shadow-device-dark">
          {/* Camera notch */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[7px] flex h-2.5 w-2.5 -translate-x-1/2 items-center justify-center rounded-full bg-zinc-900 ring-1 ring-zinc-600/60"
          >
            <span className="h-1 w-1 rounded-full bg-indigo-400/50" />
          </div>
          {viewportContent}
        </div>
        {/* Laptop Aluminum Base Lip fits cleanly within exact outer width (width + 72px) */}
        <div className="laptop-base-lip relative h-[18px] w-full rounded-b-[14px] rounded-t-[2px] shadow-lg ring-1 ring-white/10">
          <div aria-hidden="true" className="mx-auto h-[5px] w-24 rounded-b-md bg-zinc-950/60 shadow-inner" />
        </div>
      </div>
    );
  }

  // Desktop / Generic Monitor Frame
  return (
    <div className="relative flex flex-col items-center">
      <div className="device-metal-bezel relative rounded-[16px] px-[14px] pb-[18px] pt-[14px] shadow-device ring-1 ring-white/15 dark:shadow-device-dark">
        {viewportContent}
        <span
          aria-hidden="true"
          className="absolute bottom-[6px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-zinc-500/50"
        />
      </div>
      {/* Monitor Stand Neck & Base */}
      <div aria-hidden="true" className="h-[32px] w-[84px] bg-gradient-to-b from-zinc-600 via-zinc-700 to-zinc-800 shadow-inner" />
      <div aria-hidden="true" className="h-[12px] w-[220px] rounded-full bg-gradient-to-b from-zinc-600 to-zinc-800 shadow-md" />
    </div>
  );
}
