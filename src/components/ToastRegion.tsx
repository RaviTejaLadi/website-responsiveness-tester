import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import type { ToastItem } from '@/types/studio';

interface ToastRegionProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

export function ToastRegion({ toasts, onDismiss }: ToastRegionProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed bottom-4 left-1/2 z-[60] flex w-full max-w-sm -translate-x-1/2 flex-col items-center gap-2 px-4"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="animate-toast-in pastel-card-shadow pointer-events-auto flex items-center gap-2 rounded-full border border-white/90 bg-surface-elevated/95 px-4 py-2 text-xs font-bold text-foreground backdrop-blur-xl dark:border-border"
        >
          {toast.tone === 'success' ? (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          ) : toast.tone === 'warning' ? (
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          ) : (
            <Info className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
          )}
          <span>{toast.message}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => onDismiss(toast.id)}
            className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
