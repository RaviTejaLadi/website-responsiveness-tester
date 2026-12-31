import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Columns2,
  Eye,
  Globe,
  Laptop,
  Play,
  Ruler,
  Search,
  Share2,
  Smartphone,
  Sparkles,
  Tablet,
} from 'lucide-react';
import { categories } from '@/utils/categories';
import { screenSizes } from '@/utils/screenSizes';
import { QUICK_LINKS, formatDisplayUrl } from '@/utils/url';
import { CATEGORY_PASTELS } from '@/utils/pastels';
import { DEMO_STUDIO_URL } from '@/types/studio';
import type { IDeviceCategories } from '@/types/IDeviceCategories';
import { BrandMark } from './BrandMark';

interface HeroLandingProps {
  url: string;
  urlError: string;
  recentUrls: string[];
  onUrlChange: (value: string) => void;
  onSubmitUrl: (url?: string) => void;
  onLaunchDemo: (deviceKey?: string, compare?: boolean) => void;
  onLaunchPreset: (deviceKey: string) => void;
  onOpenPalette: () => void;
}

const FEATURES = [
  {
    icon: Smartphone,
    title: 'Cute realistic frames',
    description: 'Preview inside sleek phone, tablet, laptop, or clean browser frames — easy on the eyes.',
    cardClass:
      'bg-gradient-to-br from-violet-50 via-white to-fuchsia-50/70 border-violet-200/70 dark:from-violet-500/15 dark:via-surface dark:to-fuchsia-500/10 dark:border-violet-400/20',
    iconClass: 'bg-violet-100 text-violet-600 dark:bg-violet-500/25 dark:text-violet-200',
    blobClass: 'bg-violet-200/45 dark:bg-violet-500/15',
  },
  {
    icon: Columns2,
    title: 'Compare side by side',
    description: 'Open up to 6 screens together so you spot squished buttons and broken menus in one second.',
    cardClass:
      'bg-gradient-to-br from-sky-50 via-white to-cyan-50/70 border-sky-200/70 dark:from-sky-500/15 dark:via-surface dark:to-cyan-500/10 dark:border-sky-400/20',
    iconClass: 'bg-sky-100 text-sky-600 dark:bg-sky-500/25 dark:text-sky-200',
    blobClass: 'bg-sky-200/45 dark:bg-sky-500/15',
  },
  {
    icon: Ruler,
    title: 'Drag & snap effortlessly',
    description: 'Pull any frame edge with your mouse or finger and watch it gently snap to key breakpoints.',
    cardClass:
      'bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 border-emerald-200/70 dark:from-emerald-500/15 dark:via-surface dark:to-teal-500/10 dark:border-emerald-400/20',
    iconClass: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/25 dark:text-emerald-200',
    blobClass: 'bg-emerald-200/45 dark:bg-emerald-500/15',
  },
  {
    icon: Share2,
    title: 'One-click share links',
    description: 'Send a teammate your exact URL, device, frame style, and compare wall with a single link.',
    cardClass:
      'bg-gradient-to-br from-orange-50 via-white to-rose-50/70 border-orange-200/70 dark:from-orange-500/15 dark:via-surface dark:to-rose-500/10 dark:border-orange-400/20',
    iconClass: 'bg-orange-100 text-orange-600 dark:bg-orange-500/25 dark:text-orange-200',
    blobClass: 'bg-orange-200/45 dark:bg-orange-500/15',
  },
];

const FEATURED_DEVICE_IDS = new Set([
  'iphone-16-pro',
  'iphone-16-pro-max',
  'samsung-s25-ultra',
  'pixel-9-pro',
  'ipad-pro-11-m4',
  'ipad-air-5',
  'macbook-pro-14-m4',
  'macbook-air-15-m3',
  'studio-display-27',
  'monitor-fhd-24',
  'generic-720p',
  'generic-1080p',
]);

const QUICK_CHIP_COLORS = [
  'border-sky-200 bg-sky-50/90 text-sky-800 hover:bg-sky-100 dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-sky-200',
  'border-emerald-200 bg-emerald-50/90 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-200',
  'border-orange-200 bg-orange-50/90 text-orange-800 hover:bg-orange-100 dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-orange-200',
];

export function HeroLanding({
  url,
  urlError,
  recentUrls,
  onUrlChange,
  onSubmitUrl,
  onLaunchDemo,
  onLaunchPreset,
  onOpenPalette,
}: HeroLandingProps) {
  const [activeTab, setActiveTab] = useState<keyof IDeviceCategories>('Mobile');
  const totalDevices = Object.keys(screenSizes).length;
  const categoryEntries = Object.entries(categories) as [
    keyof IDeviceCategories,
    IDeviceCategories[keyof IDeviceCategories],
  ][];
  const currentDevices = categories[activeTab].devices;
  const activePastel = CATEGORY_PASTELS[activeTab];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmitUrl();
  };

  return (
    <div className="studio-hero-aurora relative flex-1 overflow-hidden">
      {/* Gentle drifting pastel mesh aura clouds */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-float-slow absolute -left-24 top-16 h-72 w-72 rounded-full bg-violet-300/35 blur-3xl dark:bg-violet-500/15" />
        <div className="animate-float-slower absolute -right-24 top-24 h-80 w-80 rounded-full bg-sky-300/35 blur-3xl dark:bg-sky-500/15" />
        <div className="animate-float-slow absolute left-1/3 top-[420px] h-72 w-72 rounded-full bg-rose-200/35 blur-3xl dark:bg-rose-500/15" />
        <div className="animate-float-slower absolute bottom-20 right-1/4 h-72 w-72 rounded-full bg-emerald-200/35 blur-3xl dark:bg-emerald-500/15" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">
        {/* Hero Headline + Friendly Pill Launcher */}
        <section className="animate-studio-in mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-white/85 px-4 py-1.5 text-xs font-bold text-violet-700 shadow-sm backdrop-blur dark:border-violet-400/25 dark:bg-surface/85 dark:text-violet-200">
            <Sparkles className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
            <span>{totalDevices}+ screens ready</span>
            <span className="h-1 w-1 rounded-full bg-violet-300" aria-hidden="true" />
            <span className="text-sky-700 dark:text-sky-300">Free & super easy</span>
          </div>

          <h1
            id="main-heading"
            tabIndex={-1}
            className="text-balance text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.9rem] lg:leading-[1.06]"
          >
            See your website shine on <span className="pastel-text-gradient">every screen size.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Paste any link or{' '}
            <code className="rounded-full bg-violet-100 px-2.5 py-0.5 text-[0.88em] font-semibold text-violet-700 dark:bg-violet-500/20 dark:text-violet-200">
              localhost
            </code>{' '}
            to preview phones, tablets, laptops, and desktops side by side — no complicated setup, just joyful testing.
          </p>

          {/* Soft Frosted Pill URL Launcher */}
          <form onSubmit={handleSubmit} className="mt-8" noValidate>
            <label htmlFor="hero-url-input" className="sr-only">
              Website URL to preview
            </label>
            <div className="pastel-card-shadow mx-auto flex max-w-2xl flex-col gap-2 rounded-[26px] border border-white/90 bg-white/90 p-2 backdrop-blur-xl transition-all focus-within:ring-4 focus-within:ring-violet-300/35 dark:border-border dark:bg-surface/90 sm:flex-row sm:items-center sm:rounded-full">
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600 dark:bg-sky-500/20 dark:text-sky-300">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <input
                  id="hero-url-input"
                  type="url"
                  inputMode="url"
                  autoComplete="url"
                  placeholder="Type a link like mysite.com or localhost:3000"
                  value={url}
                  onChange={(event) => onUrlChange(event.target.value)}
                  className="h-11 w-full min-w-0 bg-transparent text-sm font-medium text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-none sm:text-[15px]"
                />
              </div>
              <button
                type="submit"
                className="pastel-brand-gradient inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold text-white shadow-glow transition-all hover:scale-[1.02] hover:brightness-105 active:scale-[0.98]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                Preview Now
              </button>
            </div>

            {urlError && (
              <p
                role="alert"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-200"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {urlError}
              </p>
            )}
          </form>

          {/* Colorful Soft Pastel Quick-Launch Pills */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => onLaunchDemo('macbook-pro-14-m4', false)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-violet-200 bg-violet-100/90 px-4 text-xs font-bold text-violet-800 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-violet-200/80 dark:border-violet-400/30 dark:bg-violet-500/20 dark:text-violet-200"
            >
              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              Try Live Demo
            </button>
            <button
              type="button"
              onClick={() => onLaunchDemo(undefined, true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-rose-200 bg-rose-100/90 px-4 text-xs font-bold text-rose-800 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-rose-200/80 dark:border-rose-400/30 dark:bg-rose-500/20 dark:text-rose-200"
            >
              <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
              Compare 3 Screens
            </button>
            {QUICK_LINKS.filter((item) => !item.isBuiltin).map((item, idx) => (
              <button
                key={item.url}
                type="button"
                onClick={() => onSubmitUrl(item.url)}
                title={item.hint}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-all hover:-translate-y-0.5 ${
                  QUICK_CHIP_COLORS[idx % QUICK_CHIP_COLORS.length]
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {recentUrls.filter((item) => item !== DEMO_STUDIO_URL).length > 0 && (
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <span className="mr-1 font-semibold">Recent:</span>
              {recentUrls
                .filter((item) => item !== DEMO_STUDIO_URL)
                .slice(0, 4)
                .map((recent) => (
                  <button
                    key={recent}
                    type="button"
                    onClick={() => onSubmitUrl(recent)}
                    className="max-w-[200px] truncate rounded-full border border-border bg-white/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground/80 transition-colors hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 dark:bg-surface/80 dark:hover:bg-violet-500/20"
                  >
                    {formatDisplayUrl(recent)}
                  </button>
                ))}
            </div>
          )}
        </section>

        {/* Colorful Interactive 3-Device Showcase Stage */}
        <section
          aria-label="Interactive multi-device showcase"
          className="animate-studio-in-delay-1 relative mx-auto mt-12 max-w-6xl lg:mt-14"
        >
          <div className="pastel-card-shadow relative overflow-hidden rounded-[32px] border border-white/90 bg-white/75 p-5 backdrop-blur-xl dark:border-border dark:bg-surface/75 sm:p-8 lg:p-11">
            {/* Silky Rainbow Top Border */}
            <div className="pastel-rainbow-line absolute inset-x-0 top-0 h-[4px]" aria-hidden="true" />

            {/* Soft pastel halo pools behind each device */}
            <div
              className="pointer-events-none absolute bottom-0 left-10 h-60 w-60 rounded-full bg-violet-200/45 blur-3xl dark:bg-violet-500/15"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-6 left-1/2 h-64 w-80 -translate-x-1/2 rounded-full bg-emerald-200/35 blur-3xl dark:bg-emerald-500/15"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-0 right-10 h-60 w-60 rounded-full bg-sky-200/45 blur-3xl dark:bg-sky-500/15"
              aria-hidden="true"
            />

            <div className="relative mx-auto flex flex-col items-center gap-6 lg:min-h-[372px] lg:flex-row lg:items-end lg:justify-center lg:gap-4">
              {/* Mobile Card */}
              <button
                type="button"
                onClick={() => onLaunchDemo('iphone-16-pro', false)}
                className="group relative w-[204px] shrink-0 text-left transition-transform duration-300 ease-out hover:-translate-y-2.5 focus-visible:outline-offset-4 lg:z-20 lg:-mr-10 lg:w-[200px]"
                aria-label="Open demo in iPhone 16 Pro"
              >
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-100 px-2.5 py-0.5 text-[10px] font-bold text-violet-700 dark:border-violet-400/25 dark:bg-violet-500/25 dark:text-violet-200">
                    <Smartphone className="h-2.5 w-2.5" aria-hidden="true" />
                    Phone · 402px
                  </span>
                </div>
                <div className="device-metal-bezel rounded-[30px] p-[6px] shadow-device dark:shadow-device-dark">
                  <div className="overflow-hidden rounded-[24px] bg-white dark:bg-[#1b192b]">
                    <div className="flex h-6 items-center justify-between bg-zinc-950 px-3 text-[8px] font-semibold text-white">
                      <span>9:41</span>
                      <span className="h-2.5 w-10 rounded-full bg-black ring-1 ring-white/15" />
                      <span>100%</span>
                    </div>
                    <div className="space-y-2 bg-gradient-to-b from-violet-50/80 via-white to-rose-50/60 p-3 dark:from-violet-500/10 dark:via-transparent dark:to-rose-500/10">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-foreground">
                          <span className="h-3.5 w-3.5 rounded-md bg-gradient-to-br from-violet-400 to-rose-400" />
                          Bloom
                        </span>
                        <span className="rounded-full bg-violet-100 px-1.5 py-0.5 text-[8px] font-bold text-violet-700 dark:bg-violet-500/25 dark:text-violet-200">
                          base
                        </span>
                      </div>
                      <div className="rounded-xl bg-violet-100/90 p-2.5 dark:bg-violet-500/20">
                        <div className="text-[8px] font-bold text-violet-600 dark:text-violet-300">Happy Visitors</div>
                        <div className="text-sm font-extrabold text-violet-900 dark:text-white">48.2k</div>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="rounded-xl bg-sky-100/90 p-2 dark:bg-sky-500/20">
                          <div className="text-[7px] font-bold text-sky-700 dark:text-sky-200">Score</div>
                          <div className="text-xs font-extrabold text-sky-900 dark:text-white">98%</div>
                        </div>
                        <div className="rounded-xl bg-emerald-100/90 p-2 dark:bg-emerald-500/20">
                          <div className="text-[7px] font-bold text-emerald-700 dark:text-emerald-200">Speed</div>
                          <div className="text-xs font-extrabold text-emerald-900 dark:text-white">0.7s</div>
                        </div>
                      </div>
                      <div className="flex h-11 items-end gap-1 rounded-xl bg-white/80 p-2 dark:bg-white/5">
                        {[45, 72, 60, 90, 78, 95].map((h, i) => (
                          <span
                            key={i}
                            className="flex-1 rounded-t-md"
                            style={{
                              height: `${h}%`,
                              background: ['#c4b5fd', '#93c5fd', '#6ee7b7', '#fde68a', '#fdba74', '#fda4af'][i],
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </button>

              {/* Center Laptop Card */}
              <button
                type="button"
                onClick={() => onLaunchDemo('macbook-pro-14-m4', false)}
                className="group relative w-full max-w-[556px] shrink text-left transition-transform duration-300 ease-out hover:-translate-y-2 focus-visible:outline-offset-4 lg:z-10"
                aria-label="Open demo in MacBook Pro 14 inch"
              >
                <div className="mb-2 flex items-center justify-between px-3">
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-500/25 dark:text-emerald-200">
                    <Laptop className="h-3 w-3" aria-hidden="true" />
                    Laptop · 1512 × 982
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-violet-600 shadow-sm transition-transform group-hover:translate-x-0.5 dark:bg-surface dark:text-violet-300">
                    Click to try live <ArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="mx-auto w-[93%]">
                  <div className="device-metal-bezel rounded-t-[20px] p-[7px] pb-0 shadow-device dark:shadow-device-dark">
                    <div className="overflow-hidden rounded-t-[13px] bg-white dark:bg-[#1a1829]">
                      <div className="pastel-rainbow-line h-[2.5px]" />
                      <div className="flex items-center gap-2 border-b border-border/70 bg-violet-50/50 px-3 py-2 dark:bg-white/5">
                        <div className="flex gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                        </div>
                        <div className="mx-auto flex h-[18px] w-44 items-center justify-center rounded-full bg-white px-2.5 font-mono text-[9px] font-medium text-muted-foreground shadow-sm dark:bg-surface">
                          bloom.studio/dashboard
                        </div>
                      </div>
                      <div className="space-y-3 bg-gradient-to-br from-violet-50/40 via-white to-sky-50/50 p-4 dark:from-violet-500/5 dark:via-transparent dark:to-sky-500/5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-lg bg-gradient-to-br from-violet-400 via-sky-400 to-rose-400 text-[9px] font-bold text-white">
                              B
                            </span>
                            <span className="text-xs font-extrabold text-foreground">Bloom Studio</span>
                          </div>
                          <div className="hidden gap-3 text-[9px] font-semibold text-muted-foreground sm:flex">
                            <span>Overview</span>
                            <span>Insights</span>
                            <span>Devices</span>
                          </div>
                          <span className="pastel-brand-gradient rounded-full px-2.5 py-1 text-[9px] font-bold text-white">
                            New Check
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {[
                            { lbl: 'Visitors', val: '48.2k', cls: 'bg-violet-100/90 text-violet-900 dark:bg-violet-500/20 dark:text-violet-100' },
                            { lbl: 'Projects', val: '1,284', cls: 'bg-sky-100/90 text-sky-900 dark:bg-sky-500/20 dark:text-sky-100' },
                            { lbl: 'Score', val: '98.4%', cls: 'bg-emerald-100/90 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-100' },
                            { lbl: 'Speed', val: '0.72s', cls: 'bg-orange-100/90 text-orange-900 dark:bg-orange-500/20 dark:text-orange-100' },
                          ].map((kpi) => (
                            <div key={kpi.lbl} className={`rounded-xl p-2.5 ${kpi.cls}`}>
                              <div className="text-[8px] font-bold opacity-75">{kpi.lbl}</div>
                              <div className="mt-0.5 text-xs font-extrabold tabular-nums">{kpi.val}</div>
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-3 gap-2.5">
                          <div className="col-span-2 flex h-24 items-end gap-1.5 rounded-2xl border border-border/60 bg-white/90 p-3 dark:bg-white/5">
                            {[42, 66, 78, 56, 94, 62, 84, 72, 92].map((h, i) => (
                              <div
                                key={i}
                                className="flex-1 rounded-t-lg"
                                style={{
                                  height: `${h}%`,
                                  background: [
                                    '#c4b5fd',
                                    '#a5b4fc',
                                    '#93c5fd',
                                    '#7dd3fc',
                                    '#6ee7b7',
                                    '#fde68a',
                                    '#fdba74',
                                    '#fda4af',
                                    '#f0abfc',
                                  ][i],
                                }}
                              />
                            ))}
                          </div>
                          <div className="flex flex-col justify-center gap-2.5 rounded-2xl border border-border/60 bg-white/90 p-3 dark:bg-white/5">
                            {[
                              { pct: 74, c: '#a78bfa', l: 'Phone' },
                              { pct: 48, c: '#38bdf8', l: 'Tablet' },
                              { pct: 32, c: '#34d399', l: 'Laptop' },
                            ].map((row) => (
                              <div key={row.l} className="space-y-1">
                                <div className="text-[8px] font-bold text-muted-foreground">{row.l}</div>
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                                  <div className="h-full rounded-full" style={{ width: `${row.pct}%`, background: row.c }} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="laptop-base-lip h-3 w-full rounded-b-2xl shadow-md" />
              </button>

              {/* Tablet Card */}
              <button
                type="button"
                onClick={() => onLaunchDemo('ipad-air-5', false)}
                className="group relative hidden w-[212px] shrink-0 text-left transition-transform duration-300 ease-out hover:-translate-y-2.5 focus-visible:outline-offset-4 lg:z-20 lg:-ml-10 lg:block"
                aria-label="Open demo in iPad Air"
              >
                <div className="mb-2 flex items-center justify-end px-1">
                  <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-100 px-2.5 py-0.5 text-[10px] font-bold text-sky-700 dark:border-sky-400/25 dark:bg-sky-500/25 dark:text-sky-200">
                    <Tablet className="h-2.5 w-2.5" aria-hidden="true" />
                    Tablet · 820px
                  </span>
                </div>
                <div className="device-metal-bezel rounded-[24px] p-[6px] shadow-device dark:shadow-device-dark">
                  <div className="overflow-hidden rounded-[18px] bg-white p-3 dark:bg-[#1b192b]">
                    <div className="mx-auto mb-2 h-1.5 w-1.5 rounded-full bg-zinc-400/70" />
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold text-foreground">Bloom</span>
                      <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[8px] font-bold text-sky-700 dark:bg-sky-500/25 dark:text-sky-200">
                        md
                      </span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                      <div className="rounded-xl bg-sky-100/90 p-2 dark:bg-sky-500/20">
                        <div className="text-[7px] font-bold text-sky-700 dark:text-sky-200">Active</div>
                        <div className="text-xs font-extrabold text-sky-900 dark:text-white">1,284</div>
                      </div>
                      <div className="rounded-xl bg-rose-100/90 p-2 dark:bg-rose-500/20">
                        <div className="text-[7px] font-bold text-rose-700 dark:text-rose-200">Clicks</div>
                        <div className="text-xs font-extrabold text-rose-900 dark:text-white">+24%</div>
                      </div>
                    </div>
                    <div className="mt-2 flex h-20 items-end gap-1 rounded-xl bg-sky-50/80 p-2 dark:bg-white/5">
                      {[48, 70, 56, 88, 72, 94].map((h, i) => (
                        <span
                          key={i}
                          className="flex-1 rounded-t-md"
                          style={{
                            height: `${h}%`,
                            background: ['#93c5fd', '#c4b5fd', '#6ee7b7', '#fde68a', '#fdba74', '#fda4af'][i],
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Soft Pastel Feature Bento Grid */}
        <section className="animate-studio-in-delay-2 mx-auto mt-14 max-w-6xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, description, cardClass, iconClass, blobClass }) => (
              <div
                key={title}
                className={`pastel-card-shadow relative overflow-hidden rounded-3xl border p-5 transition-all duration-300 hover:-translate-y-1 ${cardClass}`}
              >
                <div
                  className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl ${blobClass}`}
                  aria-hidden="true"
                />
                <div className={`relative mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl ${iconClass}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="relative text-[15px] font-extrabold tracking-tight text-foreground">{title}</h2>
                <p className="relative mt-1.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Colorful Interactive Device Explorer */}
        <section className="pastel-card-shadow mx-auto mt-14 max-w-6xl rounded-[32px] border border-white/90 bg-white/80 p-5 backdrop-blur-xl dark:border-border dark:bg-surface/80 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-200">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Pick a screen to start
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                {totalDevices}+ popular devices
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Click any card to open it straight away in the live studio.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-border bg-surface px-4 text-xs font-bold text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 dark:hover:bg-violet-500/20 dark:hover:text-violet-200"
            >
              <Search className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              Search all {totalDevices} devices
            </button>
          </div>

          {/* Color-coded Category Tabs */}
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Device categories">
            {categoryEntries.map(([name, { devices }]) => {
              const isActive = activeTab === name;
              const style = CATEGORY_PASTELS[name];
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(name)}
                  className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-xs font-bold transition-all ${
                    isActive ? style.activeBg : `border border-transparent ${style.softBg} text-foreground/85`
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${isActive ? 'bg-white' : ''}`}
                    style={isActive ? undefined : { background: style.dotColor }}
                    aria-hidden="true"
                  />
                  <span>{name}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                      isActive ? 'bg-white/25 text-white' : 'bg-white/80 text-muted-foreground dark:bg-black/20'
                    }`}
                  >
                    {devices.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Proportional Mini Screen Thumbnail Cards */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {currentDevices
              .slice()
              .sort(([aKey], [bKey]) => Number(FEATURED_DEVICE_IDS.has(bKey)) - Number(FEATURED_DEVICE_IDS.has(aKey)))
              .slice(0, 8)
              .map(([key, device]) => {
                const maxDim = Math.max(device.width, device.height);
                const thumbW = Math.max(12, Math.round((device.width / maxDim) * 28));
                const thumbH = Math.max(12, Math.round((device.height / maxDim) * 28));

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onLaunchPreset(key)}
                    className={`group flex items-center gap-3.5 rounded-2xl border border-transparent p-3.5 text-left transition-all hover:-translate-y-0.5 hover:shadow-sm ${activePastel.softBg}`}
                  >
                    <div
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${activePastel.iconBg}`}
                    >
                      <span
                        aria-hidden="true"
                        className="rounded-[4px] border-2 border-current bg-white/70 dark:bg-black/20"
                        style={{ width: `${thumbW}px`, height: `${thumbH}px` }}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold text-foreground">{device.label}</div>
                      <div className="mt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">
                        {device.width} × {device.height}
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-foreground group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
          </div>
        </section>

        {/* Friendly Minimal Footer */}
        <footer className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-border/80 pt-6 text-xs text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <BrandMark className="h-6 w-6" />
            <span className="font-bold text-foreground">BreakPoint Studio</span>
            <span>·</span>
            <span>Made for joyful responsive testing</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full bg-violet-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 dark:bg-violet-500/20 dark:text-violet-200">
              Ctrl + K to jump
            </span>
            <span className="rounded-full bg-sky-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:bg-sky-500/20 dark:text-sky-200">
              ? for shortcuts
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
