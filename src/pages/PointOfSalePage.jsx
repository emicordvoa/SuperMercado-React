import { useMemo, useState } from 'react';
import { Alert, Box, Button, Grid, Snackbar, Stack, TextField, Typography } from '@mui/material';
import PageHeader from '../components/common/PageHeader.jsx';
import ProductSaleCard from '../components/sales/ProductSaleCard.jsx';
import CartSummary from '../components/sales/CartSummary.jsx';
import useSupermarket from '../hooks/useSupermarket.js';
import { calculateSaleTotals } from '../utils/sales.js';

export default function PointOfSalePage() {
  const { state, dispatch } = useSupermarket();
  const [searchText, setSearchText] = useState('');
  const [feedback, setFeedback] = useState({ open: false, message: '', severity: 'success' });

  const availableProducts = useMemo(() => {
    return state.products.filter((product) => product.isActive && product.stock > 0 && `${product.name} ${product.sku}`.toLowerCase().includes(searchText.toLowerCase()));
  }, [state.products, searchText]);

  const cartItems = useMemo(() => {
    return state.cart
      .map((item) => {
        const product = state.products.find((productItem) => productItem.id === item.productId);
        return product ? { ...item, product } : null;
      })
      .filter(Boolean);
  }, [state.cart, state.products]);

  const { subtotal, taxAmount, total } = useMemo(() => {
    const result = calculateSaleTotals(cartItems.map((item) => ({ productId: item.productId, quantity: item.quantity })), state.products, state.settings.taxRate);
    return { subtotal: result.subtotal, taxAmount: result.taxAmount, total: result.total };
  }, [cartItems, state.products, state.settings.taxRate]);

  function handleAddProduct(product) {
    const cartItem = state.cart.find((item) => item.productId === product.id);
    const currentQuantity = cartItem ? cartItem.quantity : 0;
    if (currentQuantity + 1 > product.stock) {
      setFeedback({ open: true, message: 'No hay suficiente stock para agregar este producto', severity: 'error' });
      return;
    }
    dispatch({ type: 'addToCart', payload: { productId: product.id } });
    setFeedback({ open: true, message: 'Producto agregado al carrito', severity: 'success' });
  }

  function handleQuantityChange(productId, value) {
    const product = state.products.find((item) => item.id === productId);
    if (!product) return;
    if (value > product.stock) {
      setFeedback({ open: true, message: 'No puedes solicitar más que el stock disponible', severity: 'error' });
      return;
    }
    dispatch({ type: 'updateCartItemQuantity', payload: { productId, quantity: Number(value) } });
  }

  function handleRemove(productId) {
    dispatch({ type: 'removeFromCart', payload: productId });
  }

  function handleCheckout() {
    if (cartItems.length === 0) {
      setFeedback({ open: true, message: 'El carrito está vacío', severity: 'info' });
      return;
    }

    const invalidItem = cartItems.find((item) => item.quantity > item.product.stock);
    if (invalidItem) {
      setFeedback({ open: true, message: 'Ajusta las cantidades antes de finalizar', severity: 'error' });
      return;
    }

    dispatch({ type: 'completeSale', payload: { cartItems: cartItems.map((item) => ({ productId: item.productId, quantity: item.quantity })) } });
    setFeedback({ open: true, message: 'Venta registrada con éxito', severity: 'success' });
  }

  return (
    <Box>
      <PageHeader title="Caja" description="Vende productos, controla el carrito y registra ventas." />
      <Grid container spacing={2}>
        <Grid item xs={12} lg={7}>
          <TextField fullWidth label="Buscar producto" value={searchText} onChange={(event) => setSearchText(event.target.value)} sx={{ mb: 2 }} />
          <Grid container spacing={2}>
            {availableProducts.map((product) => (
              <Grid item xs={12} md={6} key={product.id}>
                <ProductSaleCard product={product} onAdd={handleAddProduct} />
              </Grid>
            ))}
            {availableProducts.length === 0 ? (
              <Grid item xs={12}>
                <Alert severity="info">No hay productos disponibles que coincidan con la búsqueda.</Alert>
              </Grid>
            ) : null}
          </Grid>
        </Grid>
        <Grid item xs={12} lg={5}>
          <CartSummary subtotal={subtotal} taxAmount={taxAmount} total={total} onCheckout={handleCheckout} />
          <Box sx={{ mt: 2, p: 2, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
            <Typography variant="h6" gutterBottom>
              Carrito ({cartItems.length})
            </Typography>
            <Stack spacing={2}>
              {cartItems.length === 0 ? (
                <Typography color="text.secondary">Agrega productos para ver el resumen.</Typography>
              ) : (
                cartItems.map((item) => (
                  <Box key={item.productId} sx={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 1, alignItems: 'center', p: 1, borderRadius: 1, border: '1px solid', borderColor: 'divider' }}>
                    <Box>
                      <Typography>{item.product.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.product.sku}
                      </Typography>
                    </Box>
                    <TextField
                      type="number"
                      value={item.quantity}
                      inputProps={{ min: 1, max: item.product.stock }}
                      onChange={(event) => handleQuantityChange(item.productId, event.target.value)}
                      size="small"
                      sx={{ width: 90 }}
                    />
                    <Button color="error" size="small" onClick={() => handleRemove(item.productId)}>
                      Quitar
                    </Button>
                  </Box>
                ))
              )}
            </Stack>
          </Box>
        </Grid>
      </Grid>
      <Snackbar open={feedback.open} autoHideDuration={3000} onClose={() => setFeedback((current) => ({ ...current, open: false }))}>
        <Alert severity={feedback.severity} sx={{ width: '100%' }}>
          {feedback.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
