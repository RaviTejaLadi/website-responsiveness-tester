import { createContext } from 'react';

export type ThemeMode = 'light' | 'dark';
export type ColorTheme = 'ocean' | 'purple' | 'emerald' | 'amber' | 'rose' | 'teal';

interface ThemeContextType {
  theme: ThemeMode;
  colorTheme: ColorTheme;
  toggleTheme: () => void;
  setColorTheme: (theme: ColorTheme) => void;
}

export const DynamicThemeContext = createContext<ThemeContextType | undefined>(undefined);
