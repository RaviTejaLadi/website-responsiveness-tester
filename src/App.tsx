import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Eye, ExternalLink, AlertCircle, Globe, Shield, Loader2 } from 'lucide-react';
import { Alert, AlertBody, AlertHeader, Button, Card, CardContent, CardHeader } from 'kalki-ui';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { screenSizes } from './utils/screenSizes';
import { categories } from './utils/categories';
import type { IDeviceCategories } from './types/IDeviceCategories';
import HeroHeader from './components/HeroHeader';
import { ThemeToggle } from './components/ThemeToggle';

const PROXY_PREFIX = 'https://cors-anywhere.herokuapp.com/';
const RECENT_URLS_STORAGE_KEY = 'recent_urls';
const MAX_RECENT_URLS = 6;
const DEMO_URLS = ['https://kalki-ui.vercel.app', 'https://vercel.com', 'https://github.com'];
type Orientation = 'portrait' | 'landscape';
type CategoryName = keyof IDeviceCategories | 'Custom';
type ResizeMode = 'width' | 'both';
const INPUT_CLASS =
  'h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring';

const normalizeUrl = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

const isValidHttpUrl = (value: string) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const buildPreviewUrl = (targetUrl: string, useProxy: boolean) => {
  return useProxy ? `${PROXY_PREFIX}${targetUrl}` : targetUrl;
};

const App = () => {
  const [url, setUrl] = useState('');
  const [urlError, setUrlError] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [originalUrl, setOriginalUrl] = useState('');
  const [activeSize, setActiveSize] = useState('iphone-12');
  const [activeCategory, setActiveCategory] = useState<CategoryName>('Mobile');
  const [customWidth, setCustomWidth] = useState('1280');
  const [customHeight, setCustomHeight] = useState('800');
  const [orientation, setOrientation] = useState<Orientation>('portrait');
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [useProxy, setUseProxy] = useState(true);
  const [fitToScreen, setFitToScreen] = useState(true);
  const [recentUrls, setRecentUrls] = useState<string[]>([]);
  const [deviceSearch, setDeviceSearch] = useState('');
  const [manualViewport, setManualViewport] = useState<{ width: number; height: number } | null>(null);
  const [resizeMode, setResizeMode] = useState<ResizeMode | null>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(() => {
    return typeof window !== 'undefined' ? window.innerWidth : 1280;
  });
  const resizeStateRef = useRef<{
    startX: number;
    startY: number;
    startWidth: number;
    startHeight: number;
    scaleAtStart: number;
    mode: ResizeMode;
  } | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(RECENT_URLS_STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return;
      const validUrls = parsed.filter((item): item is string => typeof item === 'string').slice(0, MAX_RECENT_URLS);
      setRecentUrls(validUrls);
    } catch {
      // Ignore invalid local storage data.
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_URLS_STORAGE_KEY, JSON.stringify(recentUrls));
    } catch {
      // Ignore local storage write failures.
    }
  }, [recentUrls]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => setViewportWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const categoryEntries = useMemo(() => {
    return Object.entries(categories) as [keyof IDeviceCategories, IDeviceCategories[keyof IDeviceCategories]][];
  }, []);

  const filteredDevices = useMemo(() => {
    if (!isDeviceCategory(activeCategory)) return [];
    const query = deviceSearch.trim().toLowerCase();
    const devices = categories[activeCategory].devices;
    if (!query) return devices;
    return devices.filter(([, device]) => {
      return (
        device.label.toLowerCase().includes(query) ||
        `${device.width}`.includes(query) ||
        `${device.height}`.includes(query)
      );
    });
  }, [activeCategory, deviceSearch]);

  const selectedDevice = useMemo(() => {
    if (activeSize === 'custom') return undefined;
    return screenSizes[activeSize as keyof typeof screenSizes];
  }, [activeSize]);

  const presetViewport = useMemo(() => {
    const parsedCustomWidth = Number.parseInt(customWidth, 10);
    const parsedCustomHeight = Number.parseInt(customHeight, 10);

    let width =
      activeSize === 'custom'
        ? Number.isFinite(parsedCustomWidth)
          ? parsedCustomWidth
          : 1280
        : screenSizes[activeSize as keyof typeof screenSizes]?.width ?? 1280;
    let height =
      activeSize === 'custom'
        ? Number.isFinite(parsedCustomHeight)
          ? parsedCustomHeight
          : 800
        : screenSizes[activeSize as keyof typeof screenSizes]?.height ?? 800;

    if (orientation === 'landscape') {
      [width, height] = [height, width];
    }

    return {
      width: Math.max(320, Math.min(width, 5120)),
      height: Math.max(320, Math.min(height, 3200)),
    };
  }, [activeSize, customWidth, customHeight, orientation]);

  const activeViewport = manualViewport ?? presetViewport;
  const hasMatchingDevice = filteredDevices.some(([key]) => key === activeSize);

  const shellHorizontalPadding = viewportWidth < 640 ? 40 : 112;
  const availablePreviewWidth = Math.max(280, viewportWidth - shellHorizontalPadding);
  const browserChromeHeight = 42;
  const fullFrameHeight = activeViewport.height + browserChromeHeight;
  const previewScale = fitToScreen ? Math.min(1, availablePreviewWidth / activeViewport.width) : 1;
  const renderedFrameWidth = Math.round(activeViewport.width * previewScale);
  const renderedFrameHeight = Math.round(fullFrameHeight * previewScale);

  const finishLoading = () => {
    setTimeout(() => {
      setIsLoading(false);
    }, 700);
  };

  const saveRecentUrl = (formattedUrl: string) => {
    setRecentUrls((prev) => {
      const deduped = [formattedUrl, ...prev.filter((item) => item !== formattedUrl)];
      return deduped.slice(0, MAX_RECENT_URLS);
    });
  };

  const handleLoadPreview = (inputValue = url) => {
    const formattedUrl = normalizeUrl(inputValue);
    if (!formattedUrl) {
      setUrlError('Please enter a website URL.');
      return;
    }
    if (!isValidHttpUrl(formattedUrl)) {
      setUrlError('Please enter a valid URL (example: https://example.com).');
      return;
    }

    setUrl(formattedUrl);
    setUrlError('');
    setOriginalUrl(formattedUrl);
    setPreviewUrl(buildPreviewUrl(formattedUrl, useProxy));
    setHasError(false);
    setIsLoading(true);
    saveRecentUrl(formattedUrl);
    finishLoading();
  };

  const handleIframeError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  const toggleProxy = () => {
    setUseProxy((currentMode) => {
      const nextMode = !currentMode;
      if (originalUrl) {
        setIsLoading(true);
        setHasError(false);
        setPreviewUrl(buildPreviewUrl(originalUrl, nextMode));
        finishLoading();
      }
      return nextMode;
    });
  };

  const handleReset = () => {
    setUrl('');
    setUrlError('');
    setPreviewUrl('');
    setOriginalUrl('');
    setCustomWidth('1280');
    setCustomHeight('800');
    setActiveSize('iphone-12');
    setActiveCategory('Mobile');
    setOrientation('portrait');
    setFitToScreen(true);
    setDeviceSearch('');
    setManualViewport(null);
    setResizeMode(null);
    setHasError(false);
    setUseProxy(true);
    setIsLoading(false);
  };

  useEffect(() => {
    setManualViewport(null);
  }, [activeSize, activeCategory, customWidth, customHeight, orientation]);

  useEffect(() => {
    if (!resizeMode || !resizeStateRef.current) return;

    const handlePointerMove = (event: MouseEvent) => {
      const resizeState = resizeStateRef.current;
      if (!resizeState) return;

      const deltaX = (event.clientX - resizeState.startX) / resizeState.scaleAtStart;
      const deltaY = (event.clientY - resizeState.startY) / resizeState.scaleAtStart;

      const nextWidth = Math.max(280, Math.min(5120, Math.round(resizeState.startWidth + deltaX)));
      const nextHeight = Math.max(
        320,
        Math.min(3200, Math.round(resizeState.startHeight + (resizeState.mode === 'both' ? deltaY : 0)))
      );

      setManualViewport((current) => ({
        width: nextWidth,
        height: resizeState.mode === 'both' ? nextHeight : current?.height ?? resizeState.startHeight,
      }));
    };

    const handlePointerUp = () => {
      setResizeMode(null);
      resizeStateRef.current = null;
    };

    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
    };
  }, [resizeMode]);

  const handleResizeStart = (mode: ResizeMode, event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    resizeStateRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      startWidth: activeViewport.width,
      startHeight: activeViewport.height,
      scaleAtStart: previewScale || 1,
      mode,
    };
    setResizeMode(mode);
  };

  const handleUrlKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleLoadPreview();
    }
  };

  function isDeviceCategory(category: string): category is keyof IDeviceCategories {
    return ['Mobile', 'Tablet', 'Laptop', 'Desktop', 'Generic'].includes(category);
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-background via-background to-muted/30 p-3 sm:p-5 lg:p-7">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 left-[12%] h-64 w-64 rounded-full bg-foreground/5 blur-3xl" />
        <div className="absolute bottom-[-9rem] right-[8%] h-80 w-80 rounded-full bg-foreground/10 blur-3xl" />
      </div>
      <div className="absolute right-4 top-4 z-20">
        <ThemeToggle />
      </div>
      <div className="mx-auto w-full max-w-7xl space-y-6 sm:space-y-7">
        {/* Header */}
        <HeroHeader
          icon={<Globe className="h-4 w-4 text-white" />}
          title="BreakPoint Studio"
          subtitle="Preview your website in real device dimensions, switch orientation, and validate layout behavior before shipping."
        />

        {/* Input Section */}
        <section className="rounded-xl border border-border/60 bg-card/80 p-3 shadow-xl backdrop-blur sm:p-5">
          <div className="space-y-3">
            <div className="grid gap-2 xl:grid-cols-[minmax(0,1fr)_auto_auto_auto] xl:items-end">
              <div className="space-y-2">
                <label
                  htmlFor="url-input"
                  className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                >
                  Website URL
                </label>
                <input
                  id="url-input"
                  type="url"
                  placeholder="example.com or https://example.com"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    if (urlError) setUrlError('');
                  }}
                  onKeyDown={handleUrlKeyDown}
                  className={`${INPUT_CLASS} sm:text-base`}
                />
              </div>

              <Button
                onClick={() => handleLoadPreview()}
                disabled={!url.trim() || isLoading}
                variant="primary"
                size="sm"
                className="h-10 min-w-[108px] px-4 font-semibold"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                    Loading
                  </>
                ) : (
                  <>
                    <Eye className="mr-1.5 h-4 w-4" />
                    Preview
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="h-10 min-w-[96px] px-4 font-semibold"
                title="Reset"
              >
                <RotateCcw className="mr-1.5 h-4 w-4" />
                Reset
              </Button>

              <Button
                variant={useProxy ? 'primary' : 'outline'}
                size="sm"
                onClick={toggleProxy}
                className="h-10 min-w-[124px] font-semibold"
              >
                <Shield className="mr-1.5 h-3.5 w-3.5" />
                Proxy {useProxy ? 'On' : 'Off'}
              </Button>
            </div>

            {urlError && (
              <Alert variant="danger" className="border-destructive/40 bg-destructive/10">
                <AlertBody className="flex items-center gap-2 text-sm text-foreground">
                  <AlertCircle className="h-4 w-4" />
                  {urlError}
                </AlertBody>
              </Alert>
            )}

            <div className="grid gap-2 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start">
              <div className="pt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Quick links
              </div>
              <div className="flex flex-wrap gap-2">
                {DEMO_URLS.map((demoUrl) => (
                  <Button
                    key={demoUrl}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setUrl(demoUrl);
                      handleLoadPreview(demoUrl);
                    }}
                    className="h-8 px-3 text-xs"
                  >
                    {demoUrl.replace(/^https?:\/\//, '')}
                  </Button>
                ))}
                {recentUrls.map((recentUrl) => (
                  <Button
                    key={recentUrl}
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setUrl(recentUrl);
                      handleLoadPreview(recentUrl);
                    }}
                    className="h-8 border border-border/70 bg-background/70 px-3 text-xs"
                  >
                    {recentUrl.replace(/^https?:\/\//, '')}
                  </Button>
                ))}
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Use proxy for websites that block iframe embedding or strict cross-origin previews.
            </p>
          </div>
        </section>

        {/* Device and viewport controls */}
        <section className="rounded-xl border border-border/60 bg-card/80 p-3 shadow-xl backdrop-blur sm:p-5">
          <div className="space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Device configuration
            </div>
            <div className="flex flex-wrap gap-2">
              {categoryEntries.map(([categoryName, { color, devices }]) => (
                <Button
                  key={categoryName}
                  variant={activeCategory === categoryName ? 'dark' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setActiveCategory(categoryName);
                    setDeviceSearch('');
                    if (devices.length > 0) {
                      setActiveSize(devices[0][0]);
                    }
                  }}
                  className={`h-8 px-3 text-xs font-semibold ${
                    activeCategory === categoryName ? `${color} text-white` : ''
                  }`}
                >
                  {categoryName}
                  <span className="ml-1 rounded-full bg-background/25 px-1.5 py-0.5 text-[10px]">{devices.length}</span>
                </Button>
              ))}
              <Button
                variant={activeCategory === 'Custom' ? 'dark' : 'outline'}
                size="sm"
                onClick={() => {
                  setActiveCategory('Custom');
                  setActiveSize('custom');
                  setDeviceSearch('');
                }}
                className="h-8 px-3 text-xs font-semibold"
              >
                Custom
              </Button>
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(300px,1fr)] xl:items-start">
              <div className="space-y-3">
                {activeCategory !== 'Custom' && (
                  <>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Find device
                    </label>
                    <input
                      type="text"
                      placeholder="Search by device name or width"
                      value={deviceSearch}
                      onChange={(event) => setDeviceSearch(event.target.value)}
                      className={INPUT_CLASS}
                    />
                    <Select value={hasMatchingDevice ? activeSize : undefined} onValueChange={setActiveSize}>
                      <SelectTrigger className={`${INPUT_CLASS} justify-between pr-3`}>
                        <SelectValue placeholder="Select a device size" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[320px] bg-popover/95 backdrop-blur-sm">
                        {filteredDevices.length > 0 ? (
                          filteredDevices.map(([key, device]) => (
                            <SelectItem key={key} value={key} className="py-2">
                              <div className="flex w-full items-center gap-2">
                                <device.icon className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" />
                                <span className="flex-1 text-sm">{device.label}</span>
                                <span className="text-xs text-muted-foreground">
                                  {device.width}x{device.height}
                                </span>
                              </div>
                            </SelectItem>
                          ))
                        ) : (
                          <SelectItem value="no-matching-device" disabled className="text-xs text-muted-foreground">
                            No devices found for this query.
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </>
                )}

                {activeCategory === 'Custom' && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Width (px)
                      </label>
                      <input
                        type="number"
                        min="320"
                        max="5120"
                        value={customWidth}
                        onChange={(event) => setCustomWidth(event.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Height (px)
                      </label>
                      <input
                        type="number"
                        min="320"
                        max="3200"
                        value={customHeight}
                        onChange={(event) => setCustomHeight(event.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid gap-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-border/70 bg-background/65 p-3">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Orientation
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant={orientation === 'portrait' ? 'dark' : 'outline'}
                        onClick={() => setOrientation('portrait')}
                        className="h-8 flex-1 text-xs"
                      >
                        Portrait
                      </Button>
                      <Button
                        size="sm"
                        variant={orientation === 'landscape' ? 'dark' : 'outline'}
                        onClick={() => setOrientation('landscape')}
                        className="h-8 flex-1 text-xs"
                      >
                        Landscape
                      </Button>
                    </div>
                  </div>

                  <div className="rounded-lg border border-border/70 bg-background/65 p-3">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Fit preview
                    </div>
                    <Button
                      size="sm"
                      variant={fitToScreen ? 'dark' : 'outline'}
                      onClick={() => setFitToScreen((prev) => !prev)}
                      className="h-8 w-full text-xs"
                    >
                      {fitToScreen ? 'Auto fit enabled' : 'Show full width'}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border/70 bg-background/65 p-3">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Viewport</div>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="rounded-md bg-muted px-2 py-1 font-semibold text-foreground">
                  {activeViewport.width}x{activeViewport.height}
                </span>
                <span className="text-xs text-muted-foreground">
                  {manualViewport
                    ? 'Manual resize override'
                    : activeSize === 'custom'
                    ? 'Custom viewport'
                    : selectedDevice?.label ?? 'Selected preset'}
                </span>
                <span className="w-full text-xs text-muted-foreground sm:ml-auto sm:w-auto sm:text-right">
                  Scale {Math.round(previewScale * 100)}%
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {manualViewport && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setManualViewport(null)}
                    className="h-8 px-3 text-xs"
                  >
                    Reset manual resize
                  </Button>
                )}
                <span className="text-xs text-muted-foreground">
                  Drag the right edge or bottom-right corner of the preview frame to resize it like browser devtools.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Preview Section */}
        {previewUrl && (
          <section className="overflow-hidden rounded-xl border border-border/60 bg-card/80 shadow-2xl backdrop-blur-xl">
            <div className="border-b border-border/60 px-3 py-3 sm:px-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
                  <span className="rounded-md bg-muted px-2 py-1 text-xs font-semibold text-foreground">
                    Live preview
                  </span>
                  <span className="truncate">{originalUrl.replace(/^https?:\/\//, '')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLoadPreview(originalUrl)}
                    className="h-8 px-3 text-xs"
                  >
                    <Eye className="mr-1.5 h-3.5 w-3.5" />
                    Reload
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(originalUrl, '_blank', 'noopener,noreferrer')}
                    className="h-8 px-3 text-xs"
                  >
                    <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                    Open
                  </Button>
                </div>
              </div>
            </div>

            {/* Error Alert */}
            {hasError && (
              <Alert
                variant="warning"
                className="m-4 border-warning/40 bg-gradient-to-r from-warning/15 to-destructive/10 sm:m-5"
              >
                <AlertHeader className="flex items-center gap-2 text-sm text-foreground">
                  <AlertCircle className="h-4 w-4" />
                  Unable to load the website
                </AlertHeader>
                <AlertBody className="text-foreground">
                  <div className="space-y-2">
                    <p className="font-semibold">This could be due to:</p>
                    <ul className="ml-4 list-inside list-disc space-y-1 text-sm">
                      <li>Website blocking iframe embedding (X-Frame-Options)</li>
                      <li>HTTPS/SSL certificate issues</li>
                      <li>Website doesn't exist or is temporarily down</li>
                      <li>CORS restrictions</li>
                    </ul>
                    <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={toggleProxy}
                        className="h-8 flex-1 text-xs font-semibold sm:flex-none"
                      >
                        Try {useProxy ? 'Direct' : 'Proxy'} Mode
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(originalUrl, '_blank')}
                        className="h-8 flex-1 text-xs font-semibold sm:flex-none"
                      >
                        <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                        Open in New Tab
                      </Button>
                    </div>
                  </div>
                </AlertBody>
              </Alert>
            )}

            {/* Preview Frame */}
            <div className="p-3 sm:p-5">
              <div className="overflow-auto rounded-lg border border-border/60 bg-background/70 p-2 sm:p-3">
                <div
                  className="relative mx-auto"
                  style={{ width: `${renderedFrameWidth}px`, height: `${renderedFrameHeight}px` }}
                >
                  <div
                    className="origin-top-left"
                    style={{
                      width: `${activeViewport.width}px`,
                      height: `${fullFrameHeight}px`,
                      transform: `scale(${previewScale})`,
                    }}
                  >
                    <div className="relative overflow-hidden rounded-lg border border-border/60 shadow-2xl">
                      {/* Browser Chrome Simulation */}
                      <div className="flex items-center gap-2 border-b border-border/60 bg-muted px-3 py-2">
                        <div className="flex gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-foreground/25" />
                          <span className="h-2.5 w-2.5 rounded-full bg-foreground/45" />
                          <span className="h-2.5 w-2.5 rounded-full bg-foreground/65" />
                        </div>
                        <div className="min-w-0 flex-1 truncate rounded-md bg-background px-2 py-1 text-xs text-muted-foreground">
                          {previewUrl}
                        </div>
                      </div>

                      {/* Website Frame */}
                      <div className="relative" style={{ height: `${activeViewport.height}px` }}>
                        {isLoading ? (
                          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-background to-muted/45">
                            <div className="space-y-2 text-center">
                              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                              <p className="text-sm font-semibold text-foreground">Loading website...</p>
                            </div>
                          </div>
                        ) : (
                          <iframe
                            src={previewUrl}
                            className="h-full w-full border-0"
                            title={`Website preview at ${activeViewport.width}px width`}
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
                            loading="lazy"
                            onError={handleIframeError}
                            onLoad={() => setHasError(false)}
                          />
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label="Resize preview width"
                    onMouseDown={(event) => handleResizeStart('width', event)}
                    className="absolute right-[-10px] top-1/2 z-20 hidden h-16 w-5 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-border/80 bg-background/95 shadow-md md:flex"
                  >
                    <span className="h-8 w-[2px] rounded-full bg-muted-foreground/70" />
                  </button>

                  <button
                    type="button"
                    aria-label="Resize preview width and height"
                    onMouseDown={(event) => handleResizeStart('both', event)}
                    className="absolute bottom-[-10px] right-[-10px] z-20 flex h-6 w-6 cursor-nwse-resize items-center justify-center rounded-full border border-border/80 bg-background/95 shadow-md"
                  >
                    <span className="h-2.5 w-2.5 rotate-45 border-b-2 border-r-2 border-muted-foreground/80" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                <span>
                  Rendering at {activeViewport.width}x{activeViewport.height} ({Math.round(previewScale * 100)}% scale)
                </span>
                <span className="text-right">
                  Drag frame handles to resize manually, or disable Fit preview for 1:1 width testing.
                </span>
              </div>
            </div>

            {/* Info Footer */}
            <div className="border-t border-border/60 bg-muted/35 px-4 py-3">
              <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                <p>Some websites block embedding because of security headers. Use “Open” for exact behavior checks.</p>
                {originalUrl && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(originalUrl, '_blank', 'noopener,noreferrer')}
                    className="h-8 self-start px-3 text-xs font-semibold sm:self-auto"
                  >
                    <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                    Open Original
                  </Button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Getting Started */}
        {!previewUrl && (
          <section className="rounded-xl border border-border/60 bg-card/75 p-3 shadow-xl backdrop-blur sm:p-5">
            <HeroHeader
              icon={<Eye className="h-4 w-4 text-white" />}
              title="BreakPoint Studio"
              subtitle={`Pick from ${
                Object.keys(screenSizes).length
              }+ presets, switch between portrait and landscape, and catch layout issues before production.`}
            />

            {/* Device Categories Overview */}
            <div className="mx-auto mb-6 columns-1 space-y-4 sm:columns-2 lg:columns-3 xl:columns-4">
              {categoryEntries.map(([categoryName, { color, devices }]) => {
                const Icon = devices[0]?.[1]?.icon;
                return (
                  <Card
                    key={categoryName}
                    className="break-inside-avoid rounded-lg border border-border/60 bg-card/85 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3">
                        <div className={`inline-flex h-10 w-10 items-center justify-center rounded-md ${color}`}>
                          {Icon && <Icon className="h-4 w-4 text-white" />}
                        </div>
                        <div>
                          <h4 className="text-base font-semibold text-foreground">{categoryName}</h4>
                          <p className="text-xs text-muted-foreground">{devices.length} presets</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-1.5 text-xs text-muted-foreground">
                        {devices.slice(0, 2).map((deviceEntry: [string, { label: string }]) => (
                          <div key={deviceEntry[0]} className="rounded-md bg-muted/55 px-2.5 py-1.5">
                            {deviceEntry[1].label}
                          </div>
                        ))}
                        {devices.length > 2 && <span className="inline-block pt-1">+{devices.length - 2} more</span>}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="rounded-lg border border-border/60 bg-background/70 p-3 text-xs text-muted-foreground">
              For best results, test both orientations, keep proxy enabled for iframe-restricted websites, and verify
              final behavior by opening the original tab.
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default App;
