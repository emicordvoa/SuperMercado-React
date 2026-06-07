import { useState } from 'react';
import { Box, Button, FormControl, InputLabel, MenuItem, Select, Stack, TextField, Typography } from '@mui/material';
import PageHeader from '../components/common/PageHeader.jsx';
import useSupermarket from '../hooks/useSupermarket.js';
import { THEME_MODES } from '../types/supermarket.js';

export default function SettingsPage() {
  const { state, dispatch } = useSupermarket();
  const [themeMode, setThemeMode] = useState(state.themeMode);
  const [taxRate, setTaxRate] = useState(state.settings.taxRate);
  const [message, setMessage] = useState('');

  function handleSave() {
    if (taxRate < 0 || taxRate > 100) {
      setMessage('El IVA debe estar entre 0 y 100.');
      return;
    }
    dispatch({ type: 'updateThemeMode', payload: themeMode });
    dispatch({ type: 'updateSettings', payload: { taxRate: Number(taxRate) } });
    setMessage('Configuración guardada.');
  }

  return (
    <Box>
      <PageHeader title="Configuración" description="Personaliza el modo de tema y el IVA para el punto de venta." />
      <Stack spacing={3} sx={{ maxWidth: 520 }}>
        <FormControl fullWidth>
          <InputLabel>Modo</InputLabel>
          <Select label="Modo" value={themeMode} onChange={(event) => setThemeMode(event.target.value)}>
            {THEME_MODES.map((mode) => (
              <MenuItem key={mode} value={mode}> {mode === 'system' ? 'Sistema' : mode === 'light' ? 'Claro' : 'Oscuro'} </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField label="IVA (%)" type="number" value={taxRate} onChange={(event) => setTaxRate(Number(event.target.value))} helperText="Porcentaje de impuesto aplicado a la venta." fullWidth />
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button variant="contained" onClick={handleSave}>
            Guardar configuración
          </Button>
        </Box>
        {message ? <Typography color="success.main">{message}</Typography> : null}
        <Box sx={{ p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
          <Typography variant="subtitle1">Información del MVP</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Este MVP funciona con datos locales y administra productos, categorías, ventas e inventario sin backend.
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            IVA actual: {state.settings.taxRate}%.
          </Typography>
          <Typography variant="body2">Modo actual: {state.themeMode}</Typography>
        </Box>
      </Stack>
    </Box>
  );
}
