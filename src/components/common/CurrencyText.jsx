import { Typography } from '@mui/material';
import { formatCurrency } from '../../utils/currency.js';

export default function CurrencyText({ value, currency = 'BOB' }) {
  return <Typography component="span">{formatCurrency(value, currency)}</Typography>;
}
