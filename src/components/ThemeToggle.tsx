import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from 'kalki-ui';
import { useTheme } from '@/hooks/useTheme';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      size="sm"
      className="h-10 w-10 rounded-xl border border-border/70 bg-card/70 p-0 text-foreground shadow-sm backdrop-blur transition-colors hover:bg-accent/70"
    >
      {theme === 'light' ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </Button>
  );
};
