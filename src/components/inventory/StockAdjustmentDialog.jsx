import { useMemo, useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, Stack, TextField } from '@mui/material';

const movementTypes = [
  { value: 'in', label: 'Entrada' },
  { value: 'out', label: 'Salida' },
  { value: 'adjustment', label: 'Ajuste' },
];

export default function StockAdjustmentDialog({ open, onClose, products, onSubmit }) {
  const [values, setValues] = useState({ productId: '', type: 'in', quantity: 0, reason: '' });
  const [errors, setErrors] = useState({});

  const selectedProduct = useMemo(() => products.find((product) => product.id === values.productId), [products, values.productId]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: name === 'quantity' ? Number(value) : value }));
  }

  function validate() {
    const nextErrors = {};
    if (!values.productId) nextErrors.productId = 'Seleccione un producto';
    if (values.quantity <= 0) nextErrors.quantity = 'Cantidad debe ser mayor a cero';
    if (!values.reason.trim()) nextErrors.reason = 'Motivo es requerido';
    if (values.type === 'out' && selectedProduct && values.quantity > selectedProduct.stock) {
      nextErrors.quantity = 'No puede retirar más del stock disponible';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    onSubmit(values);
    setValues({ productId: '', type: 'in', quantity: 0, reason: '' });
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Ajustar inventario</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <FormControl fullWidth error={Boolean(errors.productId)}>
            <InputLabel>Producto</InputLabel>
            <Select label="Producto" name="productId" value={values.productId} onChange={handleChange}>
              {products.map((product) => (
                <MenuItem key={product.id} value={product.id}>
                  {product.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Tipo</InputLabel>
            <Select label="Tipo" name="type" value={values.type} onChange={handleChange}>
              {movementTypes.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField label="Cantidad" name="quantity" type="number" value={values.quantity} onChange={handleChange} error={Boolean(errors.quantity)} helperText={errors.quantity} fullWidth />
          <TextField label="Motivo" name="reason" value={values.reason} onChange={handleChange} error={Boolean(errors.reason)} helperText={errors.reason} fullWidth multiline rows={3} />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Registrar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
