import { DynamicThemeContext } from '@/context/DynamicThemeContext';
import { useContext } from 'react';

export const useTheme = () => {
  const context = useContext(DynamicThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
