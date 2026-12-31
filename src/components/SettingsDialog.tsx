import { useEffect, useRef, type MouseEvent } from 'react';
import { Check, Moon, Palette, Shield, Sun, X } from 'lucide-react';
import { ACCENT_PRESETS } from '@/context/DynamicThemeContext';
import { useTheme } from '@/hooks/useTheme';
import { DEFAULT_CUSTOM_PROXY, type FrameStyle, type ProxyMode, type StudioSettings } from '@/types/studio';

interface SettingsDialogProps {
  open: boolean;
  settings: StudioSettings;
  onClose: () => void;
  onUpdateSettings: (patch: Partial<StudioSettings>) => void;
}

const PROXY_OPTIONS: { id: ProxyMode; title: string; desc: string }[] = [
  {
    id: 'direct',
    title: 'Direct (Recommended)',
    desc: 'Loads sites straight into the iframe. Best for localhost and embed-friendly domains.',
  },
  {
    id: 'custom',
    title: 'Custom Proxy URL',
    desc: 'Routes requests through your own CORS/frame proxy prefix.',
  },
  {
    id: 'cors-anywhere',
    title: 'Legacy cors-anywhere',
    desc: 'Requires manual temporary opt-in on cors-anywhere.herokuapp.com.',
  },
];

export function SettingsDialog({ open, settings, onClose, onUpdateSettings }: SettingsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { theme, setTheme, colorTheme, setColorTheme } = useTheme();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="settings-title"
      className="studio-dialog"
    >
      <div className="flex max-h-[min(84dvh,680px)] flex-col">
        <div className="pastel-rainbow-line h-[3px] w-full" aria-hidden="true" />
        <div className="flex shrink-0 items-center justify-between border-b border-border/80 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-rose-100 text-rose-500 dark:bg-rose-500/20 dark:text-rose-200">
              <Palette className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 id="settings-title" className="text-sm font-extrabold text-foreground">
              Themes & Settings
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="studio-scroll flex-1 space-y-6 overflow-y-auto p-5">
          {/* Appearance */}
          <section className="space-y-3">
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">Appearance</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                aria-pressed={theme === 'light'}
                onClick={() => setTheme('light')}
                className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left text-xs font-bold transition-all ${
                  theme === 'light'
                    ? 'border-amber-300 bg-amber-50 text-amber-900 shadow-sm dark:bg-amber-500/20 dark:text-amber-200'
                    : 'border-border bg-background text-foreground hover:bg-muted/60'
                }`}
              >
                <Sun className="h-4 w-4 text-amber-500" aria-hidden="true" />
                Soft Pastel Light
              </button>
              <button
                type="button"
                aria-pressed={theme === 'dark'}
                onClick={() => setTheme('dark')}
                className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left text-xs font-bold transition-all ${
                  theme === 'dark'
                    ? 'border-violet-300 bg-violet-100 text-violet-900 shadow-sm dark:border-violet-400/40 dark:bg-violet-500/25 dark:text-violet-100'
                    : 'border-border bg-background text-foreground hover:bg-muted/60'
                }`}
              >
                <Moon className="h-4 w-4 text-violet-500 dark:text-violet-300" aria-hidden="true" />
                Twilight Velvet
              </button>
            </div>

            <div className="pt-1">
              <span className="mb-2 block text-[11px] font-semibold text-muted-foreground">Color Mood</span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {ACCENT_PRESETS.map((preset) => {
                  const isActive = colorTheme === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setColorTheme(preset.id)}
                      className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-left text-xs font-bold transition-all ${
                        isActive
                          ? 'border-brand/50 bg-brand-soft text-foreground shadow-sm'
                          : 'border-border bg-background text-foreground/85 hover:bg-muted/60'
                      }`}
                    >
                      <span
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full shadow-sm"
                        style={{
                          background: `linear-gradient(135deg, ${preset.swatch}, ${preset.secondary}, ${preset.tertiary})`,
                        }}
                        aria-hidden="true"
                      >
                        {isActive && <Check className="h-3 w-3 text-white" />}
                      </span>
                      <span className="truncate">{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Workbench Preferences */}
          <section className="space-y-3 border-t border-border pt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Workbench Defaults</h3>
            <div>
              <span className="mb-2 block text-[11px] font-medium text-muted-foreground">Default Frame Style</span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'device', label: 'Hardware Bezel' },
                    { id: 'browser', label: 'Browser Window' },
                    { id: 'minimal', label: 'Bare Viewport' },
                  ] as { id: FrameStyle; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={settings.defaultFrameStyle === item.id}
                    onClick={() => onUpdateSettings({ defaultFrameStyle: item.id })}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                      settings.defaultFrameStyle === item.id
                        ? 'border-brand bg-brand-soft text-brand'
                        : 'border-border bg-background text-foreground/85 hover:bg-accent'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5">
                <div>
                  <span className="block text-xs font-semibold text-foreground">Show Breakpoint Ruler Bar</span>
                  <span className="text-[11px] text-muted-foreground">Quick-jump buttons for sm, md, lg, xl, 2xl</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.showRulers}
                  onChange={(event) => onUpdateSettings({ showRulers: event.target.checked })}
                  className="h-4 w-4 rounded border-border"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5">
                <div>
                  <span className="block text-xs font-semibold text-foreground">Snap to Tailwind Breakpoints</span>
                  <span className="text-[11px] text-muted-foreground">Magnetically align width while dragging handles</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.snapToBreakpoints}
                  onChange={(event) => onUpdateSettings({ snapToBreakpoints: event.target.checked })}
                  className="h-4 w-4 rounded border-border"
                />
              </label>
            </div>
          </section>

          {/* Proxy Mode */}
          <section className="space-y-3 border-t border-border pt-5">
            <div className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Proxy Routing</h3>
            </div>
            <div className="space-y-2">
              {PROXY_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={settings.proxyMode === option.id}
                  onClick={() => onUpdateSettings({ proxyMode: option.id })}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                    settings.proxyMode === option.id
                      ? 'border-brand bg-brand-soft/60'
                      : 'border-border bg-background hover:bg-accent'
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      settings.proxyMode === option.id ? 'border-brand bg-brand' : 'border-input'
                    }`}
                    aria-hidden="true"
                  >
                    {settings.proxyMode === option.id && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-foreground">{option.title}</div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">{option.desc}</div>
                  </div>
                </button>
              ))}
            </div>

            {settings.proxyMode === 'custom' && (
              <div className="space-y-1.5 pt-1">
                <label htmlFor="custom-proxy-input" className="text-[11px] font-semibold text-foreground">
                  Custom Proxy Prefix
                </label>
                <input
                  id="custom-proxy-input"
                  type="url"
                  placeholder={DEFAULT_CUSTOM_PROXY}
                  value={settings.customProxyPrefix}
                  onChange={(event) => onUpdateSettings({ customProxyPrefix: event.target.value })}
                  className="h-9 w-full rounded-lg border border-border bg-background px-3 font-mono text-xs text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
                <p className="text-[11px] text-muted-foreground">
                  The URL-encoded target address will be appended to this prefix.
                </p>
              </div>
            )}
          </section>
        </div>

        <div className="flex shrink-0 justify-end border-t border-border bg-muted/40 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="pastel-brand-gradient inline-flex h-9 items-center rounded-full px-5 text-xs font-bold text-white shadow-sm transition-transform hover:scale-[1.03]"
          >
            Done
          </button>
        </div>
      </div>
    </dialog>
  );
}
