import { useMemo, useState } from 'react';
import { Button, Box, Snackbar, Alert } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '../components/common/PageHeader.jsx';
import ProductFilters from '../components/products/ProductFilters.jsx';
import ProductTable from '../components/products/ProductTable.jsx';
import ProductFormDialog from '../components/products/ProductFormDialog.jsx';
import ConfirmDialog from '../components/common/ConfirmDialog.jsx';
import useSupermarket from '../hooks/useSupermarket.js';
import { getStockStatus } from '../utils/stock.js';

export default function ProductsPage() {
  const { state, dispatch } = useSupermarket();
  const [searchText, setSearchText] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [stockStatus, setStockStatus] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const filteredProducts = useMemo(() => {
    return state.products.filter((product) => {
      const matchesSearch = searchText
        ? `${product.name} ${product.sku}`.toLowerCase().includes(searchText.toLowerCase())
        : true;
      const matchesCategory = categoryId ? product.categoryId === categoryId : true;
      const status = getStockStatus(product);
      const matchesStock = stockStatus ? status === stockStatus : true;
      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [state.products, searchText, categoryId, stockStatus]);

  function handleOpenForm(product = null) {
    setSelectedProduct(product);
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    setSelectedProduct(null);
    setIsFormOpen(false);
  }

  function handleSubmitProduct(product) {
    if (product.id && state.products.some((item) => item.id === product.id)) {
      dispatch({ type: 'updateProduct', payload: product });
      setSnackbar({ open: true, message: 'Producto actualizado', severity: 'success' });
    } else {
      dispatch({ type: 'addProduct', payload: product });
      setSnackbar({ open: true, message: 'Producto creado', severity: 'success' });
    }
  }

  function handleDeleteProduct(product) {
    const hasSales = state.sales.some((sale) => sale.items.some((item) => item.productId === product.id));
    dispatch({ type: 'deleteProduct', payload: { productId: product.id, hasSales } });
    setSnackbar({ open: true, message: hasSales ? 'Producto desactivado porque tiene ventas' : 'Producto eliminado', severity: 'success' });
    setDeleteTarget(null);
  }

  return (
    <Box>
      <PageHeader
        title="Productos"
        description="Administra el catálogo de productos y actualiza el inventario."
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenForm()}>
            Nuevo producto
          </Button>
        }
      />
      <ProductFilters
        searchText={searchText}
        onSearchChange={(event) => setSearchText(event.target.value)}
        categoryId={categoryId}
        onCategoryChange={(event) => setCategoryId(event.target.value)}
        stockStatus={stockStatus}
        onStockStatusChange={(event) => setStockStatus(event.target.value)}
        categories={state.categories}
      />
      <ProductTable products={filteredProducts} categories={state.categories} onEdit={handleOpenForm} onDelete={(product) => setDeleteTarget(product)} />
      <ProductFormDialog open={isFormOpen} initialProduct={selectedProduct} onClose={handleCloseForm} onSubmit={handleSubmitProduct} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Eliminar producto"
        description="¿Estás seguro de eliminar este producto? Si tiene ventas, se desactivará en lugar de eliminarse."
        confirmText="Eliminar"
        cancelText="Cancelar"
        onConfirm={() => deleteTarget && handleDeleteProduct(deleteTarget)}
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
