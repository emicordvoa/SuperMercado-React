import { CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material';
import { useMemo } from 'react';
import { SupermarketProvider, useSupermarketContext } from './SupermarketProvider.jsx';
import { createTheme } from '../theme/theme.js';

function ThemeModeWrapper({ children }) {
  const { state } = useSupermarketContext();
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  const resolvedMode = state.themeMode === 'system' ? (prefersDarkMode ? 'dark' : 'light') : state.themeMode;
  const theme = useMemo(() => createTheme(resolvedMode), [resolvedMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

export default function AppProviders({ children }) {
  return (
    <SupermarketProvider>
      <ThemeModeWrapper>{children}</ThemeModeWrapper>
    </SupermarketProvider>
  );
}
