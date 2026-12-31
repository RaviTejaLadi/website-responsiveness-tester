import { useEffect, useRef, type MouseEvent } from 'react';
import { Keyboard, X } from 'lucide-react';

interface ShortcutsDialogProps {
  open: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { keys: ['Ctrl', 'K'], label: 'Open Quick Command Palette' },
  { keys: ['/'], label: 'Focus Website URL Omnibox' },
  { keys: ['R'], label: 'Rotate Portrait ↔ Landscape' },
  { keys: ['G'], label: 'Toggle Single ↔ Multi-Device Compare' },
  { keys: ['F'], label: 'Cycle Frame Style (Bezel / Browser / Bare)' },
  { keys: ['M'], label: 'Toggle Breakpoint Ruler Bar' },
  { keys: ['L'], label: 'Reload Preview Frame(s)' },
  { keys: ['D'], label: 'Toggle Dark ↔ Light Mode' },
  { keys: ['?'], label: 'Show Keyboard Shortcuts' },
  { keys: ['Esc'], label: 'Close Active Dialog' },
];

export function ShortcutsDialog({ open, onClose }: ShortcutsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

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
      aria-labelledby="shortcuts-title"
      className="studio-dialog"
      style={{ width: 'min(92vw, 480px)' }}
    >
      <div className="flex flex-col">
        <div className="pastel-rainbow-line h-[3px] w-full" aria-hidden="true" />
        <div className="flex items-center justify-between border-b border-border/80 px-5 py-4">
          <div className="flex items-center gap-2">
            <Keyboard className="h-4 w-4 text-brand" aria-hidden="true" />
            <h2 id="shortcuts-title" className="text-sm font-bold text-foreground">
              Keyboard Shortcuts
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortcuts dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="divide-y divide-border/70 px-5 py-2">
          {SHORTCUTS.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-4 py-2.5 text-xs">
              <span className="text-foreground/90">{item.label}</span>
              <span className="flex shrink-0 items-center gap-1">
                {item.keys.map((key) => (
                  <kbd
                    key={key}
                    className="inline-flex min-w-[24px] items-center justify-center rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground shadow-sm"
                  >
                    {key}
                  </kbd>
                ))}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-border bg-muted/40 px-5 py-3 text-[11px] text-muted-foreground">
          Shortcuts pause automatically while typing inside an input field.
        </div>
      </div>
    </dialog>
  );
}
