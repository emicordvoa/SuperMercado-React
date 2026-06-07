import { Box, Card, CardContent, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import ReceiptIcon from '@mui/icons-material/Receipt';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import StatCard from '../components/common/StatCard.jsx';
import CurrencyText from '../components/common/CurrencyText.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import useSupermarket from '../hooks/useSupermarket.js';
import { isLowStock } from '../utils/stock.js';
import { formatDate } from '../utils/dates.js';

export default function DashboardPage() {
  const { state } = useSupermarket();
  const totalProducts = state.products.length;
  const lowStockProducts = state.products.filter((product) => isLowStock(product));
  const totalSold = state.sales.reduce((sum, sale) => sum + sale.total, 0);
  const today = new Date().toISOString().slice(0, 10);
  const salesToday = state.sales.filter((sale) => sale.createdAt.slice(0, 10) === today).length;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <StatCard title="Productos" value={totalProducts} icon={<DashboardIcon />} helperText="Total de productos activos" />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="Stock bajo" value={lowStockProducts.length} icon={<Inventory2Icon />} helperText="Productos que necesitan reposición" severity={lowStockProducts.length ? 'warning' : 'success'} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="Ventas hoy" value={salesToday} icon={<ReceiptIcon />} helperText="Transacciones del día" />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="Total vendido" value={<CurrencyText value={totalSold} />} icon={<TrendingUpIcon />} helperText="Ingresos registrados" />
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Productos con stock bajo
              </Typography>
              {lowStockProducts.length === 0 ? (
                <Typography color="text.secondary">No hay productos con stock bajo.</Typography>
              ) : (
                <List>
                  {lowStockProducts.slice(0, 5).map((product) => (
                    <ListItem key={product.id} divider>
                      <ListItemText primary={product.name} secondary={`Stock: ${product.stock} | Mínimo: ${product.minStock}`} />
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Últimas ventas
              </Typography>
              {state.sales.length === 0 ? (
                <EmptyState title="Aún no hay ventas" description="Registra una venta en la sección de caja para ver resultados aquí." />
              ) : (
                <List>
                  {state.sales.slice(0, 5).map((sale) => (
                    <ListItem key={sale.id} divider>
                      <ListItemText primary={sale.code} secondary={`Fecha: ${formatDate(sale.createdAt)} - Total: ${sale.total.toFixed(2)}`} />
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
