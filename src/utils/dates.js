const optionsDate = { year: 'numeric', month: 'short', day: 'numeric' };
const optionsDateTime = {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
};

export function formatDate(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat('es-BO', optionsDate).format(new Date(value));
}

export function formatDateTime(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat('es-BO', optionsDateTime).format(new Date(value));
}
