import { DynamicThemeContext, type ColorTheme, type ThemeMode } from '@/context/DynamicThemeContext';
import React, { useEffect, useMemo, useState } from 'react';

const colorThemes: ColorTheme[] = ['ocean', 'purple', 'emerald', 'amber', 'rose', 'teal'];

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'light';
  try {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  } catch {
    // Ignore storage access issues and fallback to media query.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const getInitialColorTheme = (): ColorTheme => {
  if (typeof window === 'undefined') return 'ocean';
  try {
    const savedColorTheme = localStorage.getItem('colorTheme') as ColorTheme | null;
    if (savedColorTheme && colorThemes.includes(savedColorTheme)) return savedColorTheme;
  } catch {
    // Ignore storage access issues and fallback to ocean theme.
  }
  return 'ocean';
};

export const DynamicThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [colorTheme, setColorTheme] = useState<ColorTheme>(getInitialColorTheme);

  useEffect(() => {
    try {
      localStorage.setItem('theme', theme);
      localStorage.setItem('colorTheme', colorTheme);
    } catch {
      // Ignore storage write failures.
    }

    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;

    colorThemes.forEach((t) => {
      document.documentElement.classList.remove(t);
    });

    document.documentElement.classList.add(colorTheme);
  }, [theme, colorTheme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const value = useMemo(() => ({ theme, colorTheme, toggleTheme, setColorTheme }), [theme, colorTheme]);

  return <DynamicThemeContext.Provider value={value}>{children}</DynamicThemeContext.Provider>;
};
