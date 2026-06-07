import { useMemo, useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, Stack, TextField } from '@mui/material';
import { createId } from '../../utils/ids.js';
import { useSupermarketContext } from '../../providers/SupermarketProvider.jsx';

const defaultProduct = {
  sku: '',
  name: '',
  categoryId: '',
  price: 0,
  cost: 0,
  stock: 0,
  minStock: 0,
  unit: 'unidad',
  isActive: true,
};

export default function ProductFormDialog({ open, initialProduct = null, onClose, onSubmit }) {
  const { state } = useSupermarketContext();
  const [values, setValues] = useState(initialProduct || defaultProduct);
  const [errors, setErrors] = useState({});

  const categories = useMemo(() => state.categories.filter((category) => category.isActive), [state.categories]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: name === 'price' || name === 'cost' || name === 'stock' || name === 'minStock' ? Number(value) : value }));
  }

  function validate() {
    const nextErrors = {};
    if (!values.sku.trim()) nextErrors.sku = 'SKU es requerido';
    if (!values.name.trim()) nextErrors.name = 'Nombre es requerido';
    if (!values.categoryId) nextErrors.categoryId = 'Categoría es requerida';
    if (values.price < 0) nextErrors.price = 'Precio no puede ser negativo';
    if (values.cost < 0) nextErrors.cost = 'Costo no puede ser negativo';
    if (values.stock < 0) nextErrors.stock = 'Stock no puede ser negativo';
    if (values.minStock < 0) nextErrors.minStock = 'Stock mínimo no puede ser negativo';
    if (!values.unit.trim()) nextErrors.unit = 'Unidad es requerida';
    if (state.products.some((product) => product.sku === values.sku.trim() && product.id !== values.id)) {
      nextErrors.sku = 'SKU ya existe';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    const productPayload = {
      ...values,
      sku: values.sku.trim(),
      name: values.name.trim(),
      categoryId: values.categoryId,
      isActive: values.isActive,
    };

    if (initialProduct?.id) {
      onSubmit({ ...productPayload, id: initialProduct.id });
    } else {
      onSubmit({ ...productPayload, id: createId('prd') });
    }
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initialProduct ? 'Editar producto' : 'Nuevo producto'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField label="SKU" name="sku" value={values.sku} onChange={handleChange} error={Boolean(errors.sku)} helperText={errors.sku} fullWidth />
          <TextField label="Nombre" name="name" value={values.name} onChange={handleChange} error={Boolean(errors.name)} helperText={errors.name} fullWidth />
          <FormControl fullWidth>
            <InputLabel>Categoría</InputLabel>
            <Select label="Categoría" name="categoryId" value={values.categoryId} onChange={handleChange} error={Boolean(errors.categoryId)}>
              {categories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  {category.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField label="Precio" name="price" type="number" value={values.price} onChange={handleChange} error={Boolean(errors.price)} helperText={errors.price} fullWidth />
            <TextField label="Costo" name="cost" type="number" value={values.cost} onChange={handleChange} error={Boolean(errors.cost)} helperText={errors.cost} fullWidth />
          </Stack>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField label="Stock" name="stock" type="number" value={values.stock} onChange={handleChange} error={Boolean(errors.stock)} helperText={errors.stock} fullWidth />
            <TextField label="Stock mínimo" name="minStock" type="number" value={values.minStock} onChange={handleChange} error={Boolean(errors.minStock)} helperText={errors.minStock} fullWidth />
          </Stack>
          <TextField label="Unidad" name="unit" value={values.unit} onChange={handleChange} error={Boolean(errors.unit)} helperText={errors.unit} fullWidth />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Guardar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
