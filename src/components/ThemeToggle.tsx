import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light pastel mode' : 'Switch to twilight dark mode'}
      title={isDark ? 'Soft Light Mode (D)' : 'Twilight Dark Mode (D)'}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface/90 transition-all hover:scale-105 hover:shadow-sm ${
        isDark
          ? 'text-amber-300 hover:bg-amber-500/15 hover:border-amber-400/35'
          : 'text-violet-600 hover:bg-violet-50 hover:border-violet-200'
      } ${className}`}
    >
      {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
};
