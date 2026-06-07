import { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Switch, TextField, FormControlLabel } from '@mui/material';

const defaultCategory = { name: '', description: '', isActive: true };

export default function CategoryFormDialog({ open, initialCategory = null, onClose, onSubmit }) {
  const [values, setValues] = useState(initialCategory || defaultCategory);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleSubmit() {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = 'El nombre es requerido';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSubmit({ ...values, name: values.name.trim() });
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initialCategory ? 'Editar categoría' : 'Nueva categoría'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField label="Nombre" name="name" value={values.name} onChange={handleChange} error={Boolean(errors.name)} helperText={errors.name} fullWidth />
          <TextField label="Descripción" name="description" value={values.description} onChange={handleChange} fullWidth multiline rows={3} />
          <FormControlLabel
            control={<Switch checked={values.isActive} onChange={handleChange} name="isActive" />}
            label="Activa"
          />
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
