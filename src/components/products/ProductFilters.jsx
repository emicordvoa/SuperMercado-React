import { Box, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import SearchField from '../common/SearchField.jsx';

export default function ProductFilters({ searchText, onSearchChange, categoryId, onCategoryChange, stockStatus, onStockStatusChange, categories }) {
  return (
    <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr' }, mb: 2 }}>
      <SearchField value={searchText} onChange={onSearchChange} placeholder="Buscar por nombre o SKU" />
      <FormControl fullWidth>
        <InputLabel>Categoría</InputLabel>
        <Select value={categoryId} label="Categoría" onChange={onCategoryChange}>
          <MenuItem value="">Todas</MenuItem>
          {categories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {category.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl fullWidth>
        <InputLabel>Estado</InputLabel>
        <Select value={stockStatus} label="Estado" onChange={onStockStatusChange}>
          <MenuItem value="">Todos</MenuItem>
          <MenuItem value="available">Disponible</MenuItem>
          <MenuItem value="low">Stock bajo</MenuItem>
          <MenuItem value="out">Sin stock</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
