import { createTheme as createMuiTheme } from '@mui/material/styles';

const palette = {
  light: {
    mode: 'light',
    primary: { main: '#2e7d32' },
    secondary: { main: '#f57c00' },
    success: { main: '#388e3c' },
    warning: { main: '#f9a825' },
    error: { main: '#d32f2f' },
    background: { default: '#f5f5f5', paper: '#ffffff' },
    text: { primary: '#1f2937', secondary: '#4b5563' },
  },
  dark: {
    mode: 'dark',
    primary: { main: '#81c784' },
    secondary: { main: '#ffb74d' },
    success: { main: '#66bb6a' },
    warning: { main: '#ffb300' },
    error: { main: '#ef5350' },
    background: { default: '#121212', paper: '#1e1e1e' },
    text: { primary: '#f8fafc', secondary: '#cbd5e1' },
  },
};

export function createTheme(mode) {
  return createMuiTheme({
    palette: palette[mode] || palette.light,
    typography: {
      fontFamily: ['Roboto', 'Arial', 'sans-serif'].join(','),
    },
    shape: { borderRadius: 12 },
    components: {
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
      },
    },
  });
}
