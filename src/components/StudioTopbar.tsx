import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react';
import {
  ArrowRight,
  Columns2,
  Globe,
  HelpCircle,
  Lock,
  Monitor,
  Palette,
  PanelLeft,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { ThemeToggle } from './ThemeToggle';
import type { ProxyMode, ViewMode } from '@/types/studio';
import { DEMO_STUDIO_URL } from '@/types/studio';
import { QUICK_LINKS, formatDisplayUrl, isDemoUrl, isSecureUrl } from '@/utils/url';

interface StudioTopbarProps {
  url: string;
  originalUrl: string;
  hasPreview: boolean;
  viewMode: ViewMode;
  proxyMode: ProxyMode;
  recentUrls: string[];
  sidebarOpen: boolean;
  urlInputRef: RefObject<HTMLInputElement | null>;
  onUrlChange: (value: string) => void;
  onSubmitUrl: (url?: string) => void;
  onRemoveRecentUrl: (target: string) => void;
  onViewModeChange: (mode: ViewMode) => void;
  onToggleSidebar: () => void;
  onGoHome: () => void;
  onOpenPalette: () => void;
  onOpenSettings: () => void;
  onOpenShortcuts: () => void;
}

export function StudioTopbar({
  url,
  originalUrl,
  hasPreview,
  viewMode,
  proxyMode,
  recentUrls,
  sidebarOpen,
  urlInputRef,
  onUrlChange,
  onSubmitUrl,
  onRemoveRecentUrl,
  onViewModeChange,
  onToggleSidebar,
  onGoHome,
  onOpenPalette,
  onOpenShortcuts,
  onOpenSettings,
}: StudioTopbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const omniboxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (omniboxRef.current && !omniboxRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [dropdownOpen]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setDropdownOpen(false);
    onSubmitUrl();
  };

  const displayIcon = () => {
    const candidate = originalUrl || url;
    if (isDemoUrl(candidate)) return <Sparkles className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />;
    if (candidate && isSecureUrl(candidate))
      return <Lock className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />;
    return <Globe className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />;
  };

  return (
    <header className="studio-glass sticky top-0 z-40 w-full shrink-0 border-b border-border/80">
      {/* Silky soft pastel rainbow shimmer hairline along top edge */}
      <div className="pastel-rainbow-line h-[3px] w-full opacity-90" aria-hidden="true" />

      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 sm:h-[58px] sm:flex-nowrap sm:gap-3 sm:py-0 sm:px-4">
        {/* Left: Refined Brand Identity + Friendly Devices Toggle Pill */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onGoHome}
            className="group flex items-center gap-2.5 rounded-2xl py-1 pr-1 text-left transition-all hover:opacity-90 lg:pr-2"
            aria-label="BreakPoint Studio home"
          >
            <div className="relative">
              <BrandMark className="h-8 w-8 shrink-0 drop-shadow-sm transition-transform duration-200 group-hover:scale-105" />
            </div>
            <div className={hasPreview ? 'hidden items-center gap-1.5 lg:flex' : 'flex items-center gap-1.5'}>
              <span className="text-[15px] font-extrabold tracking-tight text-foreground">BreakPoint</span>
              <span className="rounded-full bg-gradient-to-r from-violet-100 via-sky-100 to-rose-100 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-violet-700 ring-1 ring-inset ring-violet-200/70 dark:from-violet-500/25 dark:via-sky-500/20 dark:to-rose-500/25 dark:text-violet-200 dark:ring-white/10">
                Studio
              </span>
            </div>
          </button>

          {hasPreview && (
            <button
              type="button"
              onClick={onToggleSidebar}
              aria-label={sidebarOpen ? 'Hide devices panel' : 'Show devices panel'}
              aria-expanded={sidebarOpen}
              title={sidebarOpen ? 'Hide devices panel' : 'Show devices panel'}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold transition-all xl:px-3 ${
                sidebarOpen
                  ? 'border-violet-300/80 bg-violet-100/90 text-violet-800 shadow-sm dark:border-violet-400/35 dark:bg-violet-500/20 dark:text-violet-200'
                  : 'border-border bg-surface/90 text-foreground/80 hover:border-violet-200 hover:bg-violet-50/70 hover:text-violet-700 dark:hover:bg-violet-500/15'
              }`}
            >
              <PanelLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">Devices</span>
            </button>
          )}
        </div>

        {/* Center: Soft Frosted Pill Omnibox (full-width second row on mobile <640px, roomy center on tablet/desktop!) */}
        {hasPreview ? (
          <div ref={omniboxRef} className="relative order-3 w-full min-w-0 sm:order-none sm:mx-auto sm:flex-1 sm:max-w-xl">
            <form onSubmit={handleSubmit} className="flex items-center" noValidate>
              <label htmlFor="studio-url-input" className="sr-only">
                Website URL
              </label>
              <div className="flex h-10 w-full min-w-0 items-center gap-2 rounded-full border border-border bg-surface/95 pl-3.5 pr-1.5 shadow-sm transition-all focus-within:border-brand/60 focus-within:ring-4 focus-within:ring-brand/15">
                <span className="shrink-0">{displayIcon()}</span>
                <input
                  ref={urlInputRef}
                  id="studio-url-input"
                  type="text"
                  inputMode="url"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="Paste any website or localhost:3000..."
                  value={url}
                  onFocus={() => setDropdownOpen(true)}
                  onChange={(event) => onUrlChange(event.target.value)}
                  className="h-full w-full min-w-0 bg-transparent text-xs font-medium text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-none sm:text-[13px]"
                />
                {proxyMode !== 'direct' && !isDemoUrl(originalUrl) && (
                  <span className="hidden shrink-0 rounded-full border border-amber-200 bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/20 dark:text-amber-200 md:inline">
                    Proxy
                  </span>
                )}
                {url && (
                  <button
                    type="button"
                    aria-label="Clear URL input"
                    onClick={() => {
                      onUrlChange('');
                      urlInputRef.current?.focus();
                    }}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="submit"
                  className="pastel-brand-gradient inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-3 text-[11px] font-bold text-white shadow-sm transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  <span>Go</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </form>

            {/* Friendly Quick Links & Recent Popover */}
            {dropdownOpen && (
              <div
                role="region"
                aria-label="Quick URLs and recent history"
                className="pastel-card-shadow absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-border bg-popover p-2.5 backdrop-blur-xl"
              >
                <div className="px-2.5 pb-1.5 pt-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Quick launch
                </div>
                <div className="grid gap-1">
                  {QUICK_LINKS.map((item) => (
                    <button
                      key={item.url}
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        onUrlChange(item.url);
                        onSubmitUrl(item.url);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-violet-50 dark:hover:bg-violet-500/15"
                    >
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                          item.isBuiltin
                            ? 'bg-violet-100 text-violet-600 dark:bg-violet-500/25 dark:text-violet-200'
                            : 'bg-sky-100 text-sky-600 dark:bg-sky-500/25 dark:text-sky-200'
                        }`}
                      >
                        {item.isBuiltin ? (
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-bold text-foreground">{item.label}</span>
                        <span className="hidden truncate text-[11px] text-muted-foreground sm:block">{item.hint}</span>
                      </span>
                    </button>
                  ))}
                </div>

                {recentUrls.filter((item) => item !== DEMO_STUDIO_URL).length > 0 && (
                  <>
                    <div className="my-2 h-px bg-border/80" />
                    <div className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Recent sites
                    </div>
                    <div className="grid gap-0.5">
                      {recentUrls
                        .filter((item) => item !== DEMO_STUDIO_URL)
                        .map((recent) => (
                          <div
                            key={recent}
                            className="group flex items-center gap-1 rounded-xl pr-1.5 hover:bg-muted/70"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setDropdownOpen(false);
                                onUrlChange(recent);
                                onSubmitUrl(recent);
                              }}
                              className="flex min-w-0 flex-1 items-center gap-2.5 px-2.5 py-2 text-left"
                            >
                              <Globe className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
                              <span className="truncate font-mono text-xs text-foreground">
                                {formatDisplayUrl(recent)}
                              </span>
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${formatDisplayUrl(recent)} from history`}
                              onClick={() => onRemoveRecentUrl(recent)}
                              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-foreground opacity-60 hover:bg-rose-100 hover:text-rose-600 hover:opacity-100 dark:hover:bg-rose-500/20 dark:hover:text-rose-300"
                            >
                              <Trash2 className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1" />
        )}

        {/* Right: Mode Pill Switcher + Pastel Utility Icons */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {hasPreview && (
            <div
              role="group"
              aria-label="Preview layout mode"
              className="hidden items-center rounded-full border border-border bg-muted/80 p-1 lg:flex"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'single'}
                onClick={() => onViewModeChange('single')}
                className={`inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition-all ${
                  viewMode === 'single'
                    ? 'bg-surface text-violet-700 shadow-sm dark:text-violet-200'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                Focus
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'compare'}
                onClick={() => onViewModeChange('compare')}
                className={`inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition-all ${
                  viewMode === 'compare'
                    ? 'bg-surface text-sky-700 shadow-sm dark:text-sky-200'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                Compare
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick search"
            title="Quick search (Ctrl+K)"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface/90 px-2.5 text-xs font-semibold text-muted-foreground transition-all hover:border-sky-200 hover:bg-sky-50/70 hover:text-sky-700 dark:hover:bg-sky-500/15 dark:hover:text-sky-200 lg:px-3"
          >
            <Search className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
            <span className="hidden lg:inline">Find</span>
            <kbd className="hidden rounded-full border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium lg:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Themes and settings"
            title="Themes & Proxy Settings"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface/90 text-rose-500 transition-all hover:scale-105 hover:border-rose-200 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-500/15"
          >
            <Palette className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenShortcuts}
            aria-label="Keyboard shortcuts"
            title="Keyboard shortcuts (?)"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface/90 text-emerald-600 transition-all hover:scale-105 hover:border-emerald-200 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-500/15 sm:inline-flex"
          >
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
          </button>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
