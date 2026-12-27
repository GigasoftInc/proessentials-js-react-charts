export interface PriceHistory {
  symbol: string;
  /** Serial dates, as in Excel and .NET ToOADate. */
  dates: number[];
  labels: string[];
  open: number[];
  high: number[];
  low: number[];
  close: number[];
  volume: number[];
}

export const SYMBOLS = ['MSFT', 'AAPL', 'AMD', 'TSLA'];

/** Trading days in each period. */
export const PERIODS = { '6 months': 126, '1 year': 252, '5 years': 1260 };

const DAY = 86_400_000;
const EPOCH = Date.UTC(1899, 11, 30);
const amount = (text: string) => Number(text.replace('$', ''));

/** Five years of daily prices, oldest first. */
export async function loadPrices(symbol: string): Promise<PriceHistory> {
  const response = await fetch(`./data/${symbol}.csv`);
  if (!response.ok) throw new Error(`${symbol}: HTTP ${response.status}`);
  const lines = (await response.text()).trim().split(/\r?\n/).slice(1).reverse();

  const prices: PriceHistory = { symbol, dates: [], labels: [], open: [], high: [], low: [], close: [], volume: [] };
  for (const line of lines) {
    const [date, close, volume, open, high, low] = line.split(',');
    const [month, day, year] = date.split('/').map(Number);
    prices.dates.push((Date.UTC(year, month - 1, day) - EPOCH) / DAY);
    prices.labels.push(date);
    prices.open.push(amount(open));
    prices.high.push(amount(high));
    prices.low.push(amount(low));
    prices.close.push(amount(close));
    prices.volume.push(amount(volume));
  }
  return prices;
}

/** Simple moving average with Bollinger Bands of two standard deviations. */
export function bollinger(close: number[], days = 20) {
  const upper: number[] = [];
  const middle: number[] = [];
  const lower: number[] = [];
  for (let last = days - 1; last < close.length; last++) {
    const window = close.slice(last - days + 1, last + 1);
    const mean = window.reduce((sum, value) => sum + value, 0) / days;
    const deviation = Math.sqrt(window.reduce((sum, value) => sum + (value - mean) ** 2, 0) / days);
    upper[last] = mean + 2 * deviation;
    middle[last] = mean;
    lower[last] = mean - 2 * deviation;
  }
  return { upper, middle, lower };
}
