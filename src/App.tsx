import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StudioTopbar } from './components/StudioTopbar';
import { HeroLanding } from './components/HeroLanding';
import { DeviceSidebar } from './components/DeviceSidebar';
import { ViewportToolbar } from './components/ViewportToolbar';
import { SingleViewportStage } from './components/SingleViewportStage';
import { CompareWallStage } from './components/CompareWallStage';
import { CommandPalette } from './components/CommandPalette';
import { SettingsDialog } from './components/SettingsDialog';
import { ShortcutsDialog } from './components/ShortcutsDialog';
import { ToastRegion } from './components/ToastRegion';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { screenSizes } from './utils/screenSizes';
import { COMPARE_PACKS } from './utils/breakpoints';
import { buildPreviewUrl, decodeShareUrl, encodeShareUrl, isValidHttpUrl, normalizeUrl } from './utils/url';
import {
  DEFAULT_CUSTOM_PROXY,
  DEMO_STUDIO_URL,
  type CategoryName,
  type FrameStyle,
  type Orientation,
  type StudioSettings,
  type ViewMode,
} from './types/studio';

const RECENT_URLS_KEY = 'recent_urls';
const FAVORITES_KEY = 'bp_favorite_devices';
const SETTINGS_KEY = 'bp_studio_settings';
const COMPARE_KEY = 'bp_compare_devices';
const MAX_RECENT_URLS = 8;

const DEFAULT_SETTINGS: StudioSettings = {
  proxyMode: 'direct',
  customProxyPrefix: DEFAULT_CUSTOM_PROXY,
  defaultFrameStyle: 'device',
  showRulers: true,
  snapToBreakpoints: true,
};

const DEFAULT_FAVORITES = ['iphone-16-pro', 'ipad-air-5', 'macbook-pro-14-m4', 'monitor-fhd-24'];
const DEFAULT_COMPARE = COMPARE_PACKS[0].deviceKeys;

const readJson = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

const writeJson = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode failures.
  }
};

const FRAME_CYCLE: FrameStyle[] = ['device', 'browser', 'minimal'];

const App = () => {
  const { theme, toggleTheme } = useTheme();
  const { toasts, pushToast, dismissToast } = useToast();
  const urlInputRef = useRef<HTMLInputElement | null>(null);

  const initialShared = useMemo(() => decodeShareUrl(), []);

  const [settings, setSettings] = useState<StudioSettings>(() => ({
    ...DEFAULT_SETTINGS,
    ...readJson<Partial<StudioSettings>>(SETTINGS_KEY, {}),
  }));
  const [recentUrls, setRecentUrls] = useState<string[]>(() => {
    const saved = readJson<unknown>(RECENT_URLS_KEY, []);
    return Array.isArray(saved)
      ? saved.filter((item): item is string => typeof item === 'string').slice(0, MAX_RECENT_URLS)
      : [];
  });
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = readJson<unknown>(FAVORITES_KEY, DEFAULT_FAVORITES);
    return Array.isArray(saved)
      ? saved.filter((item): item is string => typeof item === 'string' && Boolean(screenSizes[item]))
      : DEFAULT_FAVORITES;
  });
  const [compareDevices, setCompareDevices] = useState<string[]>(() => {
    if (initialShared.compare && initialShared.compare.length > 0) {
      const valid = initialShared.compare.filter((k) => Boolean(screenSizes[k]));
      if (valid.length > 0) return valid;
    }
    const saved = readJson<unknown>(COMPARE_KEY, DEFAULT_COMPARE);
    const valid = Array.isArray(saved)
      ? saved.filter((item): item is string => typeof item === 'string' && Boolean(screenSizes[item]))
      : [];
    return valid.length > 0 ? valid.slice(0, 6) : DEFAULT_COMPARE;
  });

  const [url, setUrl] = useState<string>(initialShared.url ?? '');
  const [urlError, setUrlError] = useState('');
  const [originalUrl, setOriginalUrl] = useState<string>(initialShared.url ?? '');
  const [viewMode, setViewMode] = useState<ViewMode>(initialShared.view ?? 'single');
  const [activeSize, setActiveSize] = useState<string>(() => {
    if (initialShared.device && (initialShared.device === 'custom' || screenSizes[initialShared.device])) {
      return initialShared.device;
    }
    return 'iphone-16-pro';
  });
  const [activeCategory, setActiveCategory] = useState<CategoryName>(() => {
    if (initialShared.device === 'custom') return 'Custom';
    if (initialShared.device && screenSizes[initialShared.device]) {
      return screenSizes[initialShared.device].category;
    }
    return 'Mobile';
  });
  const [customWidth, setCustomWidth] = useState<string>(String(initialShared.width ?? 1280));
  const [customHeight, setCustomHeight] = useState<string>(String(initialShared.height ?? 800));
  const [orientation, setOrientation] = useState<Orientation>(initialShared.orientation ?? 'portrait');
  const [frameStyle, setFrameStyle] = useState<FrameStyle>(initialShared.frame ?? settings.defaultFrameStyle);
  const [manualViewport, setManualViewport] = useState<{ width: number; height: number } | null>(null);
  const [zoomMode, setZoomMode] = useState<'fit' | number>('fit');
  const [compareZoom, setCompareZoom] = useState<'fit' | number>('fit');
  const [effectiveScale, setEffectiveScale] = useState(1);
  const [reloadToken, setReloadToken] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  // Persist user data
  useEffect(() => {
    writeJson(RECENT_URLS_KEY, recentUrls);
  }, [recentUrls]);

  useEffect(() => {
    writeJson(FAVORITES_KEY, favorites);
  }, [favorites]);

  useEffect(() => {
    writeJson(SETTINGS_KEY, settings);
  }, [settings]);

  useEffect(() => {
    writeJson(COMPARE_KEY, compareDevices);
  }, [compareDevices]);

  // Clear manual resize when preset changes
  useEffect(() => {
    setManualViewport(null);
  }, [activeSize, orientation]);

  const hasPreview = Boolean(originalUrl);

  // Always scroll cleanly to top when transitioning between Landing and Studio Workbench.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [hasPreview]);
  const previewUrl = useMemo(
    () => buildPreviewUrl(originalUrl, settings.proxyMode, settings.customProxyPrefix),
    [originalUrl, settings.proxyMode, settings.customProxyPrefix]
  );

  const selectedDevice = activeSize === 'custom' ? undefined : screenSizes[activeSize];

  const presetViewport = useMemo(() => {
    const parsedW = Number.parseInt(customWidth, 10);
    const parsedH = Number.parseInt(customHeight, 10);
    let w = activeSize === 'custom' ? (Number.isFinite(parsedW) ? parsedW : 1280) : selectedDevice?.width ?? 393;
    let h = activeSize === 'custom' ? (Number.isFinite(parsedH) ? parsedH : 800) : selectedDevice?.height ?? 852;
    if (orientation === 'landscape') [w, h] = [h, w];
    return {
      width: Math.max(280, Math.min(w, 5120)),
      height: Math.max(320, Math.min(h, 3200)),
    };
  }, [activeSize, customWidth, customHeight, orientation, selectedDevice]);

  const activeViewport = manualViewport ?? presetViewport;
  const activeCategoryForFrame = activeSize === 'custom' ? (activeViewport.width < 640 ? 'Mobile' : activeViewport.width < 1024 ? 'Tablet' : 'Desktop') : selectedDevice?.category ?? 'Desktop';
  const deviceLabel = manualViewport
    ? 'Custom Resize'
    : activeSize === 'custom'
      ? 'Custom Viewport'
      : selectedDevice?.label ?? 'Viewport';

  const saveRecent = useCallback((formatted: string) => {
    if (formatted === DEMO_STUDIO_URL) return;
    setRecentUrls((prev) => [formatted, ...prev.filter((item) => item !== formatted)].slice(0, MAX_RECENT_URLS));
  }, []);

  const handleLoadUrl = useCallback(
    (inputValue?: string) => {
      const candidate = inputValue ?? url;
      const formatted = normalizeUrl(candidate);
      if (!formatted) {
        setUrlError('Enter a website URL or localhost address (e.g. localhost:3000).');
        return;
      }
      if (!isValidHttpUrl(formatted)) {
        setUrlError('Enter a valid URL (e.g. https://example.com or localhost:5173).');
        return;
      }
      setUrl(formatted);
      setUrlError('');
      setOriginalUrl(formatted);
      setReloadToken((t) => t + 1);
      saveRecent(formatted);
    },
    [url, saveRecent]
  );

  const handleLaunchDemo = useCallback(
    (deviceKey?: string, openCompare = false) => {
      setUrl(DEMO_STUDIO_URL);
      setUrlError('');
      setOriginalUrl(DEMO_STUDIO_URL);
      if (deviceKey && screenSizes[deviceKey]) {
        setActiveSize(deviceKey);
        setActiveCategory(screenSizes[deviceKey].category);
        setOrientation('portrait');
      }
      setViewMode(openCompare ? 'compare' : 'single');
      setReloadToken((t) => t + 1);
      pushToast(openCompare ? 'Compare Wall loaded with interactive demo' : 'Interactive demo launched', 'success');
    },
    [pushToast]
  );

  const handleLaunchPresetFromHero = useCallback(
    (deviceKey: string) => {
      handleLaunchDemo(deviceKey, false);
    },
    [handleLaunchDemo]
  );

  const handleSelectDevice = useCallback((deviceKey: string) => {
    const dev = screenSizes[deviceKey];
    if (!dev) return;
    setActiveSize(deviceKey);
    setActiveCategory(dev.category);
    setOrientation('portrait');
    setManualViewport(null);
    setViewMode('single');
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  }, []);

  const handleSelectCategory = useCallback((cat: CategoryName) => {
    setActiveCategory(cat);
    if (cat === 'Custom') {
      setActiveSize('custom');
      setManualViewport(null);
    }
  }, []);

  const handleToggleFavorite = useCallback((deviceKey: string) => {
    setFavorites((prev) =>
      prev.includes(deviceKey) ? prev.filter((item) => item !== deviceKey) : [deviceKey, ...prev]
    );
  }, []);

  const handleToggleCompareDevice = useCallback(
    (deviceKey: string) => {
      setCompareDevices((prev) => {
        if (prev.includes(deviceKey)) {
          return prev.length > 1 ? prev.filter((item) => item !== deviceKey) : prev;
        }
        if (prev.length >= 6) {
          pushToast('Maximum 6 devices in Compare Wall', 'warning');
          return prev;
        }
        return [...prev, deviceKey];
      });
    },
    [pushToast]
  );

  const handleApplyComparePack = useCallback(
    (deviceKeys: string[], label: string) => {
      setCompareDevices(deviceKeys.filter((k) => Boolean(screenSizes[k])).slice(0, 6));
      setViewMode('compare');
      pushToast(`Loaded "${label}" pack`);
    },
    [pushToast]
  );

  const handleToggleOrientation = useCallback(() => {
    setOrientation((prev) => {
      const next = prev === 'portrait' ? 'landscape' : 'portrait';
      pushToast(`Switched to ${next}`);
      return next;
    });
  }, [pushToast]);

  const handleCycleFrame = useCallback(() => {
    setFrameStyle((prev) => {
      const next = FRAME_CYCLE[(FRAME_CYCLE.indexOf(prev) + 1) % FRAME_CYCLE.length];
      pushToast(`Frame: ${next === 'device' ? 'Hardware Bezel' : next === 'browser' ? 'Browser Window' : 'Bare Viewport'}`);
      return next;
    });
  }, [pushToast]);

  const handleUpdateSettings = useCallback((patch: Partial<StudioSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      if (patch.defaultFrameStyle) {
        setFrameStyle(patch.defaultFrameStyle);
      }
      return next;
    });
  }, []);

  const handleTryProxy = useCallback(() => {
    setSettings((prev) => {
      const nextMode = prev.proxyMode === 'direct' ? 'custom' : 'direct';
      pushToast(nextMode === 'direct' ? 'Switched to Direct mode' : 'Switched to Custom Proxy mode');
      return { ...prev, proxyMode: nextMode };
    });
    setReloadToken((t) => t + 1);
  }, [pushToast]);

  const handleReload = useCallback(() => {
    if (!originalUrl) return;
    setReloadToken((t) => t + 1);
    pushToast('Reloading preview');
  }, [originalUrl, pushToast]);

  const handleShare = useCallback(async () => {
    const shareUrl = encodeShareUrl({
      url: originalUrl || DEMO_STUDIO_URL,
      device: activeSize,
      view: viewMode,
      frame: frameStyle,
      orientation,
      width: activeViewport.width,
      height: activeViewport.height,
      compare: compareDevices,
    });
    try {
      await navigator.clipboard.writeText(shareUrl);
      pushToast('Shareable snapshot link copied', 'success');
    } catch {
      pushToast('Could not access clipboard automatically', 'warning');
    }
  }, [originalUrl, activeSize, viewMode, frameStyle, orientation, activeViewport, compareDevices, pushToast]);

  const handleGoHome = useCallback(() => {
    setOriginalUrl('');
    setUrl('');
    setUrlError('');
    setManualViewport(null);
    setViewMode('single');
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  const handleRemoveRecentUrl = useCallback((target: string) => {
    setRecentUrls((prev) => prev.filter((item) => item !== target));
  }, []);

  const handleInlineResize = useCallback((nextWidth: number, nextHeight: number) => {
    setManualViewport({ width: nextWidth, height: nextHeight });
  }, []);

  const handleSelectBreakpointWidth = useCallback(
    (nextWidth: number) => {
      setManualViewport({ width: nextWidth, height: activeViewport.height });
    },
    [activeViewport.height]
  );

  // Studio keyboard shortcuts
  useKeyboardShortcuts({
    disabled: paletteOpen || settingsOpen || shortcutsOpen,
    onOpenPalette: () => setPaletteOpen(true),
    onFocusUrl: () => {
      const target = urlInputRef.current ?? document.getElementById('hero-url-input');
      if (target instanceof HTMLInputElement) {
        target.focus();
        target.select();
      }
    },
    onToggleOrientation: () => {
      if (hasPreview && viewMode === 'single') handleToggleOrientation();
    },
    onToggleCompare: () => {
      if (hasPreview) {
        setViewMode((prev) => (prev === 'single' ? 'compare' : 'single'));
      }
    },
    onCycleFrame: () => {
      if (hasPreview) handleCycleFrame();
    },
    onToggleTheme: toggleTheme,
    onToggleShortcuts: () => setShortcutsOpen(true),
    onToggleRulers: () => {
      handleUpdateSettings({ showRulers: !settings.showRulers });
    },
    onReload: handleReload,
  });

  return (
    <div
      className={`flex flex-col bg-background text-foreground ${
        hasPreview ? 'h-dvh overflow-hidden' : 'min-h-dvh'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <StudioTopbar
        url={url}
        originalUrl={originalUrl}
        hasPreview={hasPreview}
        viewMode={viewMode}
        proxyMode={settings.proxyMode}
        recentUrls={recentUrls}
        sidebarOpen={sidebarOpen}
        urlInputRef={urlInputRef}
        onUrlChange={(value) => {
          setUrl(value);
          if (urlError) setUrlError('');
        }}
        onSubmitUrl={handleLoadUrl}
        onRemoveRecentUrl={handleRemoveRecentUrl}
        onViewModeChange={setViewMode}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        onGoHome={handleGoHome}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />

      <main id="main-content" className={`flex flex-1 flex-col ${hasPreview ? 'min-h-0 overflow-hidden' : ''}`}>
        {!hasPreview ? (
          <HeroLanding
            url={url}
            urlError={urlError}
            recentUrls={recentUrls}
            onUrlChange={(value) => {
              setUrl(value);
              if (urlError) setUrlError('');
            }}
            onSubmitUrl={handleLoadUrl}
            onLaunchDemo={handleLaunchDemo}
            onLaunchPreset={handleLaunchPresetFromHero}
            onOpenPalette={() => setPaletteOpen(true)}
          />
        ) : (
          <div className="flex min-h-0 flex-1 overflow-hidden">
            <DeviceSidebar
              isOpen={sidebarOpen}
              viewMode={viewMode}
              activeCategory={activeCategory}
              activeSize={activeSize}
              customWidth={customWidth}
              customHeight={customHeight}
              favorites={favorites}
              compareDevices={compareDevices}
              onCloseMobile={() => setSidebarOpen(false)}
              onSelectCategory={handleSelectCategory}
              onSelectDevice={handleSelectDevice}
              onCustomWidthChange={(val) => {
                setCustomWidth(val);
                setActiveSize('custom');
                setManualViewport(null);
              }}
              onCustomHeightChange={(val) => {
                setCustomHeight(val);
                setActiveSize('custom');
                setManualViewport(null);
              }}
              onToggleFavorite={handleToggleFavorite}
              onToggleCompareDevice={handleToggleCompareDevice}
              onApplyComparePack={handleApplyComparePack}
              onViewModeChange={setViewMode}
            />

            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
              <ViewportToolbar
                viewMode={viewMode}
                originalUrl={originalUrl}
                deviceLabel={deviceLabel}
                width={activeViewport.width}
                height={activeViewport.height}
                dpr={selectedDevice?.dpr}
                orientation={orientation}
                isManualResize={Boolean(manualViewport)}
                frameStyle={frameStyle}
                zoomMode={zoomMode}
                effectiveScale={effectiveScale}
                showRulers={settings.showRulers}
                snapToBreakpoints={settings.snapToBreakpoints}
                compareZoom={compareZoom}
                onViewModeChange={setViewMode}
                onWidthChange={(w) => handleInlineResize(w, activeViewport.height)}
                onHeightChange={(h) => handleInlineResize(activeViewport.width, h)}
                onToggleOrientation={handleToggleOrientation}
                onResetManualResize={() => setManualViewport(null)}
                onFrameStyleChange={setFrameStyle}
                onZoomChange={setZoomMode}
                onCompareZoomChange={setCompareZoom}
                onToggleRulers={() => handleUpdateSettings({ showRulers: !settings.showRulers })}
                onToggleSnap={() => handleUpdateSettings({ snapToBreakpoints: !settings.snapToBreakpoints })}
                onApplyComparePack={handleApplyComparePack}
                onReload={handleReload}
                onShare={handleShare}
                onGoHome={handleGoHome}
              />

              {viewMode === 'single' ? (
                <SingleViewportStage
                  originalUrl={originalUrl}
                  previewUrl={previewUrl}
                  width={activeViewport.width}
                  height={activeViewport.height}
                  category={activeCategoryForFrame}
                  orientation={orientation}
                  frameStyle={frameStyle}
                  proxyMode={settings.proxyMode}
                  showRulers={settings.showRulers}
                  snapToBreakpoints={settings.snapToBreakpoints}
                  zoomMode={zoomMode}
                  reloadToken={reloadToken}
                  onEffectiveScaleChange={setEffectiveScale}
                  onResize={handleInlineResize}
                  onSelectBreakpointWidth={handleSelectBreakpointWidth}
                  onReload={handleReload}
                  onTryProxy={handleTryProxy}
                  onLoadDemo={() => handleLaunchDemo(activeSize === 'custom' ? undefined : activeSize, false)}
                />
              ) : (
                <CompareWallStage
                  deviceKeys={compareDevices}
                  originalUrl={originalUrl}
                  previewUrl={previewUrl}
                  frameStyle={frameStyle}
                  proxyMode={settings.proxyMode}
                  compareZoom={compareZoom}
                  reloadToken={reloadToken}
                  onFocusDevice={(key) => {
                    handleSelectDevice(key);
                    setViewMode('single');
                  }}
                  onRemoveDevice={handleToggleCompareDevice}
                  onReloadAll={handleReload}
                  onTryProxy={handleTryProxy}
                  onLoadDemo={() => handleLaunchDemo(undefined, true)}
                />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Accessible Native Dialogs */}
      <CommandPalette
        open={paletteOpen}
        isDark={theme === 'dark'}
        recentUrls={recentUrls}
        onClose={() => setPaletteOpen(false)}
        onSelectDevice={(key) => {
          if (!hasPreview) {
            handleLaunchDemo(key, false);
          } else {
            handleSelectDevice(key);
          }
        }}
        onSelectUrl={(nextUrl) => handleLoadUrl(nextUrl)}
        onToggleTheme={toggleTheme}
        onToggleOrientation={handleToggleOrientation}
        onToggleCompare={() => {
          if (!hasPreview) handleLaunchDemo(undefined, true);
          else setViewMode((prev) => (prev === 'single' ? 'compare' : 'single'));
        }}
        onToggleRulers={() => handleUpdateSettings({ showRulers: !settings.showRulers })}
        onShare={handleShare}
      />

      <SettingsDialog
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onUpdateSettings={handleUpdateSettings}
      />

      <ShortcutsDialog open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

      <ToastRegion toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export default App;
