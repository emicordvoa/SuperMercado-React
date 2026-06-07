import { useMemo, useState } from 'react';
import { Box, TextField } from '@mui/material';
import PageHeader from '../components/common/PageHeader.jsx';
import SalesTable from '../components/sales/SalesTable.jsx';
import SaleDetailDialog from '../components/sales/SaleDetailDialog.jsx';
import useSupermarket from '../hooks/useSupermarket.js';

export default function SalesPage() {
  const { state } = useSupermarket();
  const [searchText, setSearchText] = useState('');
  const [selectedSale, setSelectedSale] = useState(null);

  const filteredSales = useMemo(() => {
    return state.sales.filter((sale) => {
      const search = searchText.toLowerCase();
      return sale.code.toLowerCase().includes(search) || sale.createdAt.toLowerCase().includes(search);
    });
  }, [state.sales, searchText]);

  return (
    <Box>
      <PageHeader title="Ventas" description="Consulta el historial de ventas y revisa los detalles de cada transacción." />
      <Box sx={{ mb: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField fullWidth placeholder="Buscar por código o fecha" value={searchText} onChange={(event) => setSearchText(event.target.value)} />
      </Box>
      <SalesTable sales={filteredSales} onView={setSelectedSale} />
      <SaleDetailDialog open={Boolean(selectedSale)} sale={selectedSale} onClose={() => setSelectedSale(null)} />
    </Box>
  );
}
