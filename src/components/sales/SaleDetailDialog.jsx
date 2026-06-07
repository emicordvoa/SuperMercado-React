import { Dialog, DialogContent, DialogTitle, List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import CurrencyText from '../common/CurrencyText.jsx';
import { formatDateTime } from '../../utils/dates.js';

export default function SaleDetailDialog({ open, sale, onClose }) {
  if (!sale) return null;
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Detalle de Venta {sale.code}</DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Fecha: {formatDateTime(sale.createdAt)}
        </Typography>
        <List>
          {sale.items.map((item) => (
            <ListItem key={item.productId} divider>
              <ListItemText
                primary={`${item.name} x${item.quantity}`}
                secondary={`Precio unitario: ${item.unitPrice.toFixed(2)} | Subtotal: ${item.subtotal.toFixed(2)}`}
              />
            </ListItem>
          ))}
        </List>
        <Stack spacing={1} sx={{ mt: 2 }}>
          <Typography>Subtotal: <CurrencyText value={sale.subtotal} /></Typography>
          <Typography>IVA ({sale.taxRate}%): <CurrencyText value={sale.taxAmount} /></Typography>
          <Typography variant="h6">Total: <CurrencyText value={sale.total} /></Typography>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
