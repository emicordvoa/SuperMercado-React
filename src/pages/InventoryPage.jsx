import { useMemo, useState } from 'react';
import { Box, Button, Card, CardContent, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '../components/common/PageHeader.jsx';
import ProductStockChip from '../components/products/ProductStockChip.jsx';
import StockAdjustmentDialog from '../components/inventory/StockAdjustmentDialog.jsx';
import InventoryMovementsTable from '../components/inventory/InventoryMovementsTable.jsx';
import useSupermarket from '../hooks/useSupermarket.js';

export default function InventoryPage() {
  const { state, dispatch } = useSupermarket();
  const [openDialog, setOpenDialog] = useState(false);
  const [snackbar, setSnackbar] = useState(null);

  const products = useMemo(() => state.products, [state.products]);

  function handleAdjustment(values) {
    const product = state.products.find((item) => item.id === values.productId);
    if (!product) return;
    const previousStock = product.stock;
    const newStock = values.type === 'in' ? previousStock + values.quantity : Math.max(previousStock - values.quantity, 0);
    dispatch({ type: 'adjustStock', payload: { ...values, previousStock, newStock } });
    setSnackbar({ message: 'Movimiento registrado', severity: 'success' });
  }

  return (
    <Box>
      <PageHeader
        title="Inventario"
        description="Revisa el stock disponible, productos bajo nivel y ajusta inventario manualmente."
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenDialog(true)}>
            Ajustar stock
          </Button>
        }
      />
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Productos con stock
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>SKU</TableCell>
                      <TableCell>Nombre</TableCell>
                      <TableCell>Stock</TableCell>
                      <TableCell>Estado</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id} hover>
                        <TableCell>{product.sku}</TableCell>
                        <TableCell>{product.name}</TableCell>
                        <TableCell>{product.stock}</TableCell>
                        <TableCell>
                          <ProductStockChip product={product} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <InventoryMovementsTable movements={state.stockMovements} products={state.products} />
        </Grid>
      </Grid>
      <StockAdjustmentDialog open={openDialog} onClose={() => setOpenDialog(false)} products={state.products.filter((product) => product.isActive)} onSubmit={(values) => { handleAdjustment(values); setOpenDialog(false); }} />
      {snackbar ? (
        <Box sx={{ position: 'fixed', bottom: 16, right: 16 }}>
          <Typography color={snackbar.severity === 'success' ? 'success.main' : 'error.main'}>{snackbar.message}</Typography>
        </Box>
      ) : null}
    </Box>
  );
}
