import { Button, Card, CardActions, CardContent, Typography } from '@mui/material';
import CurrencyText from '../common/CurrencyText.jsx';

export default function ProductSaleCard({ product, onAdd }) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">
          {product.sku}
        </Typography>
        <Typography variant="h6" gutterBottom>
          {product.name}
        </Typography>
        <Typography variant="body2">Stock: {product.stock}</Typography>
        <Typography variant="body2">Precio: <CurrencyText value={product.price} /></Typography>
      </CardContent>
      <CardActions>
        <Button size="small" fullWidth onClick={() => onAdd(product)} disabled={product.stock <= 0}>
          Agregar
        </Button>
      </CardActions>
    </Card>
  );
}
