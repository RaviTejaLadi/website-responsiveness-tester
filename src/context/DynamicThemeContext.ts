import { createContext } from 'react';

export type ThemeMode = 'light' | 'dark';
export type ColorTheme = 'ocean' | 'purple' | 'emerald' | 'amber' | 'rose' | 'teal';

export interface AccentPreset {
  id: ColorTheme;
  label: string;
  swatch: string;
  secondary: string;
  tertiary: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'ocean', label: 'Pastel Prism', swatch: '#8b5cf6', secondary: '#38bdf8', tertiary: '#fb7185' },
  { id: 'rose', label: 'Cotton Candy', swatch: '#f472b6', secondary: '#a78bfa', tertiary: '#fda4af' },
  { id: 'teal', label: 'Mint Breeze', swatch: '#2dd4bf', secondary: '#60a5fa', tertiary: '#6ee7b7' },
  { id: 'amber', label: 'Peach Sorbet', swatch: '#fb923c', secondary: '#fb7185', tertiary: '#fcd34d' },
  { id: 'purple', label: 'Lavender Haze', swatch: '#a78bfa', secondary: '#e879f9', tertiary: '#93c5fd' },
  { id: 'emerald', label: 'Sage Meadow', swatch: '#34d399', secondary: '#38bdf8', tertiary: '#a3e635' },
];

interface ThemeContextType {
  theme: ThemeMode;
  colorTheme: ColorTheme;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  setColorTheme: (theme: ColorTheme) => void;
}

export const DynamicThemeContext = createContext<ThemeContextType | undefined>(undefined);
