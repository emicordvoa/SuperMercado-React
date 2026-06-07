import { IconButton, Tooltip } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import BrightnessAutoIcon from '@mui/icons-material/BrightnessAuto';
import useSupermarket from '../../hooks/useSupermarket.js';

const labelMap = {
  light: 'Modo claro',
  dark: 'Modo oscuro',
  system: 'Modo sistema',
};

export default function ThemeModeToggle() {
  const { state, dispatch } = useSupermarket();

  const nextMode = state.themeMode === 'light' ? 'dark' : state.themeMode === 'dark' ? 'system' : 'light';
  const icon = state.themeMode === 'light' ? LightModeIcon : state.themeMode === 'dark' ? DarkModeIcon : BrightnessAutoIcon;

  const IconComponent = icon;

  return (
    <Tooltip title={labelMap[state.themeMode] ?? 'Cambiar modo'}>
      <IconButton
        color="inherit"
        onClick={() => dispatch({ type: 'updateThemeMode', payload: nextMode })}
        size="large"
      >
        <IconComponent />
      </IconButton>
    </Tooltip>
  );
}
