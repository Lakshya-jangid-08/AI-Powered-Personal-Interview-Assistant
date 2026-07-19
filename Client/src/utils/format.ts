export function formatDate(value?: string) {
  if (!value) return 'N/A';
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat('en').format(value);
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}