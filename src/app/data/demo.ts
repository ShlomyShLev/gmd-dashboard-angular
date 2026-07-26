import { Category, Instrument, MarketSnapshot, PriceFormat } from '../models/market';

function seededHistory(seed: number, base: number, volatility: number, points = 34): number[] {
  const out: number[] = [];
  let s = seed || 1;
  let value = base;
  for (let i = 0; i < points; i++) {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    value += ((s >>> 0) / 0xffffffff - 0.5) * base * volatility;
    out.push(value);
  }
  out[out.length - 1] = base;
  return out;
}

function inst(
  id: string,
  sym: string,
  name: string,
  price: number,
  changePct: number,
  format: PriceFormat,
  seed: number,
): Instrument {
  const prevClose = price / (1 + changePct / 100);
  return {
    id,
    sym,
    name,
    price,
    change: price - prevClose,
    changePct,
    format,
    history: seededHistory(seed, price, Math.max(0.006, Math.abs(changePct) / 100 + 0.01)),
  };
}

export function demoSnapshot(): MarketSnapshot {
  const categories: Category[] = [
    {
      id: 'markets',
      cssClass: 'cat-markets',
      title: 'Markets',
      badge: 'US · EU · ASIA',
      instruments: [
        inst('SPX', 'SPX', 'S&P 500', 5432.12, 0.62, 'index', 11),
        inst('NDX', 'IXIC', 'Nasdaq Composite', 17654.3, -0.57, 'index', 12),
        inst('DJI', 'DJI', 'Dow Jones', 40218.4, -0.01, 'index', 13),
        inst('UKX', 'UKX', 'UK 100', 8214.3, 1.24, 'index', 14),
        inst('DAX', 'DAX', 'DAX 40', 18342.9, 0.58, 'index', 15),
        inst('CAC', 'CAC', 'CAC 40', 8437.89, 0.89, 'index', 16),
        inst('N225', 'N225', 'Nikkei 225', 39102.6, -0.18, 'index', 17),
        inst('RUT', 'RUT', 'Russell 2000', 2081.55, -0.92, 'index', 18),
      ],
    },
    {
      id: 'crypto',
      cssClass: 'cat-crypto',
      title: 'Crypto',
      badge: 'TOP 10 · MCAP',
      instruments: [
        inst('BTCUSD', 'BTC', 'Bitcoin', 65922, -0.91, 'usd0', 21),
        inst('ETHUSD', 'ETH', 'Ethereum', 3438.23, -0.04, 'usd', 22),
        inst('XRPUSD', 'XRP', 'Ripple', 1.1387, -0.36, 'price', 23),
        inst('SOLUSD', 'SOL', 'Solana', 177.72, -0.55, 'usd', 24),
        inst('AVAXUSD', 'AVAX', 'Avalanche', 34.63, 1.02, 'usd', 25),
        inst('DOGEUSD', 'DOGE', 'Dogecoin', 0.1615, -1.04, 'price', 26),
        inst('LINKUSD', 'LINK', 'Chainlink', 8.6325, -0.25, 'usd', 27),
        inst('BCHUSD', 'BCH', 'Bitcoin Cash', 219.173, -2.01, 'usd', 28),
      ],
    },
    {
      id: 'commodities',
      cssClass: 'cat-commodities',
      title: 'Commodities',
      badge: 'METALS · ENERGY · GRAINS',
      instruments: [
        inst('XAUUSD', 'GOLD', 'XAU/USD', 4135.0, 1.44, 'usd0', 31),
        inst('XAGUSD', 'SILVER', 'XAG/USD', 60.03, 1.56, 'usd', 32),
        inst('XPTUSD', 'PLATINUM', 'XPT/USD', 1649.8, 0.73, 'usd0', 33),
        inst('USOIL', 'WTI', 'Crude Oil', 86.48, 2.54, 'usd', 34),
        inst('BRENT', 'BRENT', 'Crude Oil', 93.88, 3.15, 'usd', 35),
        inst('NATGAS', 'NAT GAS', 'Henry Hub', 2.94, 2.62, 'price', 36),
        inst('COPPER', 'COPPER', 'HG Futures', 6.49, -0.95, 'price', 37),
        inst('SOYBEANS', 'SOYBEANS', 'CBOT $/bu', 1238.25, 1.27, 'index', 38),
      ],
    },
    {
      id: 'currencies',
      cssClass: 'cat-currencies',
      title: 'Currencies',
      badge: 'FX · MAJORS · EM',
      instruments: [
        inst('EURUSD', 'EUR/USD', 'Euro', 1.1416, 0.1, 'price', 41),
        inst('USDJPY', 'USD/JPY', 'Yen', 163.097, -0.03, 'price', 42),
        inst('GBPUSD', 'GBP/USD', 'Sterling', 1.338, 0.0, 'price', 43),
        inst('DXY', 'DXY', 'Dollar Index', 101.127, -0.05, 'index', 44),
        inst('AUDUSD', 'AUD/USD', 'Aussie', 0.6996, -0.09, 'price', 45),
        inst('USDCAD', 'USD/CAD', 'Loonie', 1.4081, -0.18, 'price', 46),
        inst('USDCNH', 'USD/CNH', 'Offshore Yuan', 6.773, 0.09, 'price', 47),
        inst('NZDUSD', 'NZD/USD', 'Kiwi', 0.5822, -0.1, 'price', 48),
      ],
    },
    {
      id: 'rates',
      cssClass: 'cat-rates',
      title: 'Rates',
      badge: 'BONDS · CB · CURVE',
      instruments: [
        inst('US10Y', 'US 10Y', 'Treasury', 4.63, 0.65, 'percent', 51),
        inst('US02Y', 'US 2Y', 'Treasury', 4.26, 1.19, 'percent', 52),
        inst('US30Y', 'US 30Y', 'Long Bond', 5.13, 0.39, 'percent', 53),
        inst('SPRD210', '2s10s', 'Yield Curve', 0.37, -5.13, 'spread', 54),
        inst('FEDFUNDS', 'FED', 'Fed Funds', 3.63, 0.0, 'percent', 55),
        inst('ECB', 'ECB', 'Deposit Rate', 2.25, 0.0, 'percent', 56),
        inst('DE10Y', 'DE 10Y', 'Bund', 2.97, -2.51, 'percent', 57),
        inst('US03M', 'US 3M', 'T-Bill', 3.87, 0.26, 'percent', 58),
      ],
    },
  ];

  return {
    categories,
    vix: { value: 16.64, change: -0.41 },
    fearGreed: { score: 43, label: 'Fear' },
  };
}
