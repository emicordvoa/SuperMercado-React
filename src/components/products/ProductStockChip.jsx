import StatusChip from '../common/StatusChip.jsx';
import { getStockStatus } from '../../utils/stock.js';

export default function ProductStockChip({ product }) {
  const stockState = getStockStatus(product);
  return <StatusChip status={stockState} label={stockState === 'available' ? 'Disponible' : stockState === 'low' ? 'Stock bajo' : 'Sin stock'} />;
}
