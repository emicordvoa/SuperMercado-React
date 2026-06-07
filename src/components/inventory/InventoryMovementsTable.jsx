import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { formatDateTime } from '../../utils/dates.js';

export default function InventoryMovementsTable({ movements, products }) {
  if (movements.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography>No hay movimientos de inventario.</Typography>
      </Paper>
    );
  }

  const getProductName = (productId) => products.find((item) => item.id === productId)?.name ?? 'Producto eliminado';

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Fecha</TableCell>
            <TableCell>Producto</TableCell>
            <TableCell>Tipo</TableCell>
            <TableCell>Cantidad</TableCell>
            <TableCell>Stock previo</TableCell>
            <TableCell>Stock nuevo</TableCell>
            <TableCell>Motivo</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {movements.map((movement, index) => (
            <TableRow key={`${movement.productId}-${index}`} hover>
              <TableCell>{formatDateTime(movement.createdAt)}</TableCell>
              <TableCell>{getProductName(movement.productId)}</TableCell>
              <TableCell>{movement.type}</TableCell>
              <TableCell>{movement.quantity}</TableCell>
              <TableCell>{movement.previousStock}</TableCell>
              <TableCell>{movement.newStock}</TableCell>
              <TableCell>{movement.reason}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
