export function formatCurrency(value, currency = 'BOB') {
  const amount = Number(value ?? 0);
  return new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
