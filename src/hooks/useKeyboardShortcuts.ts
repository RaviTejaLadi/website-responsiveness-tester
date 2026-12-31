import { useEffect } from 'react';

interface ShortcutHandlers {
  onOpenPalette: () => void;
  onFocusUrl: () => void;
  onToggleOrientation: () => void;
  onToggleCompare: () => void;
  onCycleFrame: () => void;
  onToggleTheme: () => void;
  onToggleShortcuts: () => void;
  onToggleRulers: () => void;
  onReload: () => void;
  disabled?: boolean;
}

const isEditableElement = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
};

export const useKeyboardShortcuts = ({
  onOpenPalette,
  onFocusUrl,
  onToggleOrientation,
  onToggleCompare,
  onCycleFrame,
  onToggleTheme,
  onToggleShortcuts,
  onToggleRulers,
  onReload,
  disabled = false,
}: ShortcutHandlers) => {
  useEffect(() => {
    if (disabled) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const meta = event.metaKey || event.ctrlKey;
      const key = event.key.toLowerCase();

      if (meta && key === 'k') {
        event.preventDefault();
        onOpenPalette();
        return;
      }

      if (meta || event.altKey) return;
      if (isEditableElement(event.target)) return;

      if (key === '/') {
        event.preventDefault();
        onFocusUrl();
      } else if (key === '?') {
        event.preventDefault();
        onToggleShortcuts();
      } else if (key === 'r') {
        event.preventDefault();
        onToggleOrientation();
      } else if (key === 'g') {
        event.preventDefault();
        onToggleCompare();
      } else if (key === 'f') {
        event.preventDefault();
        onCycleFrame();
      } else if (key === 'd') {
        event.preventDefault();
        onToggleTheme();
      } else if (key === 'm') {
        event.preventDefault();
        onToggleRulers();
      } else if (key === 'l') {
        event.preventDefault();
        onReload();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    disabled,
    onOpenPalette,
    onFocusUrl,
    onToggleOrientation,
    onToggleCompare,
    onCycleFrame,
    onToggleTheme,
    onToggleShortcuts,
    onToggleRulers,
    onReload,
  ]);
};
