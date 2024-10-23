import type { Departure } from '@/lib/api';

export const ProductColors = {
  'suburban': '#009154',
  subway: '#0065ad',
  tram: '#e20613',
  'bus': '#a61680',
  ferry: '#009ad8',
  express: '#e20613',
  regional: '#e20613'
}

export function getColor(line: Departure['line']) {
  // if (line.color?.bg) return line.color?.bg
  if (line.product in ProductColors) return ProductColors[line.product as keyof typeof ProductColors]
  return '#333333';
}