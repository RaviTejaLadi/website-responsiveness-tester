import { DynamicThemeContext, type ColorTheme, type ThemeMode } from '@/context/DynamicThemeContext';
import React, { useCallback, useEffect, useMemo, useState } from 'react';

const colorThemes: ColorTheme[] = ['ocean', 'purple', 'emerald', 'amber', 'rose', 'teal'];
const THEME_STORAGE_KEY = 'bp_theme_v2';

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'light';
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  } catch {
    // Ignore storage access issues and default to soft light pastel studio.
  }
  return 'light';
};

const getInitialColorTheme = (): ColorTheme => {
  if (typeof window === 'undefined') return 'ocean';
  try {
    const savedColorTheme = localStorage.getItem('colorTheme') as ColorTheme | null;
    if (savedColorTheme && colorThemes.includes(savedColorTheme)) return savedColorTheme;
  } catch {
    // Ignore storage access issues.
  }
  return 'ocean';
};

export const DynamicThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);
  const [colorTheme, setColorThemeState] = useState<ColorTheme>(getInitialColorTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write failures.
    }
  }, [theme]);

  useEffect(() => {
    colorThemes.forEach((t) => {
      document.documentElement.classList.remove(t);
    });
    document.documentElement.classList.add(colorTheme);
    try {
      localStorage.setItem('colorTheme', colorTheme);
    } catch {
      // Ignore storage write failures.
    }
  }, [colorTheme]);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const setColorTheme = useCallback((next: ColorTheme) => {
    setColorThemeState(next);
  }, []);

  const value = useMemo(
    () => ({ theme, colorTheme, toggleTheme, setTheme, setColorTheme }),
    [theme, colorTheme, toggleTheme, setTheme, setColorTheme]
  );

  return <DynamicThemeContext.Provider value={value}>{children}</DynamicThemeContext.Provider>;
};
