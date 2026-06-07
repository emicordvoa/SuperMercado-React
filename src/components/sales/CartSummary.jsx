import { Button, Divider, Paper, Stack, Typography } from '@mui/material';
import CurrencyText from '../common/CurrencyText.jsx';

export default function CartSummary({ subtotal, taxAmount, total, onCheckout }) {
  return (
    <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h6">Resumen de venta</Typography>
      <Stack direction="row" justifyContent="space-between">
        <Typography color="text.secondary">Subtotal</Typography>
        <CurrencyText value={subtotal} />
      </Stack>
      <Stack direction="row" justifyContent="space-between">
        <Typography color="text.secondary">IVA</Typography>
        <CurrencyText value={taxAmount} />
      </Stack>
      <Divider />
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="subtitle1">Total</Typography>
        <CurrencyText value={total} />
      </Stack>
      <Button variant="contained" color="primary" onClick={onCheckout} fullWidth>
        Finalizar venta
      </Button>
    </Paper>
  );
}
