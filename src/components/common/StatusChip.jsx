import { Chip } from '@mui/material';

const statusMap = {
  active: { label: 'Activo', color: 'success' },
  inactive: { label: 'Inactivo', color: 'default' },
  out: { label: 'Sin stock', color: 'error' },
  low: { label: 'Stock bajo', color: 'warning' },
  available: { label: 'Disponible', color: 'success' },
};

export default function StatusChip({ label, status = 'active' }) {
  const config = statusMap[status] ?? { label: label ?? status, color: 'default' };
  return <Chip label={label ?? config.label} color={config.color} size="small" />;
}
