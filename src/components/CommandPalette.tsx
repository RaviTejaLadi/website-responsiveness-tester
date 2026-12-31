import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  Columns2,
  CornerDownLeft,
  Moon,
  RotateCw,
  Ruler,
  Search,
  Share2,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { screenSizes } from '@/utils/screenSizes';
import { getBreakpointInfo } from '@/utils/breakpoints';
import { formatDisplayUrl } from '@/utils/url';
import { DEMO_STUDIO_URL } from '@/types/studio';

interface CommandPaletteProps {
  open: boolean;
  isDark: boolean;
  recentUrls: string[];
  onClose: () => void;
  onSelectDevice: (deviceKey: string) => void;
  onSelectUrl: (url: string) => void;
  onToggleTheme: () => void;
  onToggleOrientation: () => void;
  onToggleCompare: () => void;
  onToggleRulers: () => void;
  onShare: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Actions' | 'Recent' | 'Devices';
  label: string;
  meta: string;
  icon: typeof Sparkles;
  run: () => void;
}

export function CommandPalette({
  open,
  isDark,
  recentUrls,
  onClose,
  onSelectDevice,
  onSelectUrl,
  onToggleTheme,
  onToggleOrientation,
  onToggleCompare,
  onToggleRulers,
  onShare,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setQuery('');
      setActiveIndex(0);
      if (!dialog.open) dialog.showModal();
      window.setTimeout(() => inputRef.current?.focus(), 0);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const actions: PaletteItem[] = [
      {
        id: 'action-demo',
        group: 'Actions',
        label: 'Load Built-in Interactive Demo',
        meta: 'Aura Analytics',
        icon: Sparkles,
        run: () => onSelectUrl(DEMO_STUDIO_URL),
      },
      {
        id: 'action-compare',
        group: 'Actions',
        label: 'Toggle Multi-Device Compare Wall',
        meta: 'G',
        icon: Columns2,
        run: onToggleCompare,
      },
      {
        id: 'action-rotate',
        group: 'Actions',
        label: 'Rotate Viewport Orientation',
        meta: 'R',
        icon: RotateCw,
        run: onToggleOrientation,
      },
      {
        id: 'action-rulers',
        group: 'Actions',
        label: 'Toggle Breakpoint Ruler Bar',
        meta: 'M',
        icon: Ruler,
        run: onToggleRulers,
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        meta: 'D',
        icon: isDark ? Sun : Moon,
        run: onToggleTheme,
      },
      {
        id: 'action-share',
        group: 'Actions',
        label: 'Copy Shareable Snapshot Link',
        meta: 'URL',
        icon: Share2,
        run: onShare,
      },
    ];

    const recents: PaletteItem[] = recentUrls
      .filter((u) => u !== DEMO_STUDIO_URL)
      .slice(0, 4)
      .map((u) => ({
        id: `recent-${u}`,
        group: 'Recent',
        label: formatDisplayUrl(u),
        meta: 'Recent site',
        icon: Sparkles,
        run: () => onSelectUrl(u),
      }));

    const devices: PaletteItem[] = Object.entries(screenSizes).map(([key, device]) => ({
      id: `dev-${key}`,
      group: 'Devices',
      label: device.label,
      meta: `${device.width}×${device.height} · ${getBreakpointInfo(device.width).name}`,
      icon: device.icon,
      run: () => onSelectDevice(key),
    }));

    return [...actions, ...recents, ...devices];
  }, [
    isDark,
    recentUrls,
    onSelectDevice,
    onSelectUrl,
    onToggleTheme,
    onToggleOrientation,
    onToggleCompare,
    onToggleRulers,
    onShare,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 18);
    return allItems
      .filter((item) => item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q))
      .slice(0, 24);
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = (item: PaletteItem) => {
    item.run();
    onClose();
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-label="Quick command palette"
      className="studio-dialog"
    >
      <div className="flex max-h-[min(78dvh,560px)] flex-col">
        <div className="pastel-rainbow-line h-[3px] w-full shrink-0" aria-hidden="true" />
        {/* Search Input */}
        <div className="flex h-12 shrink-0 items-center gap-2.5 border-b border-border px-4">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <label htmlFor="palette-search" className="sr-only">
            Search devices, URLs, or studio actions
          </label>
          <input
            ref={inputRef}
            id="palette-search"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
              } else if (event.key === 'Enter' && filtered[activeIndex]) {
                event.preventDefault();
                executeItem(filtered[activeIndex]);
              }
            }}
            placeholder="Jump to a device (e.g. iPhone 16, 1440) or action..."
            className="h-full w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Results */}
        <div className="studio-scroll flex-1 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-muted-foreground">No matching devices or actions found.</div>
          ) : (
            <div className="space-y-1">
              {filtered.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => executeItem(item)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                      isSelected ? 'bg-brand-soft text-brand' : 'text-foreground hover:bg-accent'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${isSelected ? 'text-brand' : 'text-muted-foreground'}`}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1 truncate text-xs font-semibold">{item.label}</span>
                    <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {item.meta}
                    </span>
                    {isSelected && <CornerDownLeft className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-between border-t border-border bg-muted/40 px-4 py-2 text-[11px] text-muted-foreground">
          <span>↑↓ Navigate · Enter Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </dialog>
  );
}
