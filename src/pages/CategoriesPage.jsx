import { useState } from 'react';
import { Button, Box, Snackbar, Alert } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '../components/common/PageHeader.jsx';
import CategoryTable from '../components/categories/CategoryTable.jsx';
import CategoryFormDialog from '../components/categories/CategoryFormDialog.jsx';
import ConfirmDialog from '../components/common/ConfirmDialog.jsx';
import useSupermarket from '../hooks/useSupermarket.js';

export default function CategoriesPage() {
  const { state, dispatch } = useSupermarket();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  function handleOpenDialog(category = null) {
    setSelectedCategory(category);
    setIsDialogOpen(true);
  }

  function handleCloseDialog() {
    setIsDialogOpen(false);
    setSelectedCategory(null);
  }

  function handleSubmitCategory(category) {
    if (category.id) {
      dispatch({ type: 'updateCategory', payload: category });
      setSnackbar({ open: true, message: 'Categoría actualizada', severity: 'success' });
    } else {
      dispatch({ type: 'addCategory', payload: { ...category, id: `cat_${Date.now()}`, isActive: category.isActive } });
      setSnackbar({ open: true, message: 'Categoría creada', severity: 'success' });
    }
    handleCloseDialog();
  }

  function handleDeleteCategory(category) {
    const inUse = state.products.some((product) => product.categoryId === category.id);
    if (inUse) {
      setSnackbar({ open: true, message: 'No se puede eliminar una categoría en uso', severity: 'error' });
    } else {
      dispatch({ type: 'deleteCategory', payload: category.id });
      setSnackbar({ open: true, message: 'Categoría eliminada', severity: 'success' });
      setDeleteTarget(null);
    }
  }

  return (
    <Box>
      <PageHeader
        title="Categorías"
        description="Crea y organiza las categorías que agrupan tus productos."
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenDialog()}>
            Nueva categoría
          </Button>
        }
      />
      <CategoryTable categories={state.categories} onEdit={handleOpenDialog} onDelete={(category) => setDeleteTarget(category)} />
      <CategoryFormDialog open={isDialogOpen} initialCategory={selectedCategory} onClose={handleCloseDialog} onSubmit={handleSubmitCategory} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Eliminar categoría"
        description="Esta acción eliminará la categoría si no está siendo usada por productos."
        confirmText="Eliminar"
        cancelText="Cancelar"
        onConfirm={() => deleteTarget && handleDeleteCategory(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
      />
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar((current) => ({ ...current, open: false }))}>
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
