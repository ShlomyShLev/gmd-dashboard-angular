export type CategoryId = 'markets' | 'crypto' | 'commodities' | 'currencies' | 'rates';

export type PriceFormat = 'usd' | 'usd0' | 'price' | 'percent' | 'index' | 'spread';

export interface Instrument {
  id: string;
  sym: string;
  name: string;
  price: number;
  change: number;
  changePct: number;
  history: number[];
  format: PriceFormat;
}

export interface Category {
  id: CategoryId;
  cssClass: string;
  title: string;
  badge: string;
  instruments: Instrument[];
}

export interface Vix {
  value: number;
  change: number;
}

export interface FearGreed {
  score: number;
  label: string;
}

export interface MarketSnapshot {
  categories: Category[];
  vix: Vix;
  fearGreed: FearGreed;
}
