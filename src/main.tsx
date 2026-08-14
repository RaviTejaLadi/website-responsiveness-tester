import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'kalki-ui/dist/index.css';
import './index.css';
import App from './App.tsx';
import { DynamicThemeProvider } from './components/DynamicThemeProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DynamicThemeProvider>
      <App />
    </DynamicThemeProvider>
  </StrictMode>
);
