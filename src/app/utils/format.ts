import { PriceFormat } from '../models/market';

const usd0 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const usd2 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const idx = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const price4 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 });

export function formatPrice(value: number, format: PriceFormat): string {
  switch (format) {
    case 'usd0':
      return usd0.format(value);
    case 'usd':
      return usd2.format(value);
    case 'percent':
      return `${value.toFixed(3)}%`;
    case 'spread':
      return `${value >= 0 ? '+' : ''}${value.toFixed(3)}%`;
    case 'index':
      return idx.format(value);
    case 'price':
    default:
      return price4.format(value);
  }
}

export function formatPct(pct: number): string {
  return `${pct > 0 ? '+' : ''}${pct.toFixed(2)}%`;
}

export function direction(change: number): 'up' | 'down' | 'flat' {
  if (change > 0.00001) return 'up';
  if (change < -0.00001) return 'down';
  return 'flat';
}
