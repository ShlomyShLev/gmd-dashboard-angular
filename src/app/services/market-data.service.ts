import { Injectable, OnDestroy, signal } from '@angular/core';
import { demoSnapshot } from '../data/demo';
import { FearGreed, Instrument, MarketSnapshot, Vix } from '../models/market';

const TICK_MS = 1500;

@Injectable({
  providedIn: 'root'
})
export class MarketDataService implements OnDestroy {
  public snapshot = signal<MarketSnapshot>(demoSnapshot());
  public vix = signal<Vix>(this.snapshot().vix);
  public fearGreed = signal<FearGreed>(this.snapshot().fearGreed);
  public live = signal<boolean>(false);

  private readonly timer?: any;
  private source?: EventSource;

  constructor() {
    // In a real scenario, you'd check environment for VITE_SSE_URL
    const SSE_ENDPOINT = ''; 
    
    if (SSE_ENDPOINT) {
      this.connectSse(SSE_ENDPOINT);
    } else {
      this.timer = setInterval(() => this.applyTick(), TICK_MS);
    }
  }

  private applyTick(): void {
    const next = structuredClone(this.snapshot());
    for (const cat of next.categories) {
      for (const i of cat.instruments) this.jitter(i);
    }
    next.vix.value = this.clamp(next.vix.value + (this.random() - 0.52) * 0.35, 9, 45);
    next.vix.change = this.round(next.vix.value - (this.vix().value - this.vix().change), 2);
    next.fearGreed.score = Math.round(this.clamp(next.fearGreed.score + (this.random() - 0.5) * 2.5, 0, 100));
    next.fearGreed.label = this.fearGreedLabel(next.fearGreed.score);

    this.snapshot.set(next);
    this.vix.set(next.vix);
    this.fearGreed.set(next.fearGreed);
    this.live.set(true);
  }

  private connectSse(url: string): void {
    this.source = new EventSource(url);
    this.source.addEventListener('open', () => this.live.set(true));
    this.source.addEventListener('error', () => this.live.set(false));
    this.source.addEventListener('snapshot', (e) => {
      const data = JSON.parse(e.data);
      this.snapshot.set(data);
      this.vix.set(data.vix);
      this.fearGreed.set(data.fearGreed);
      this.live.set(true);
    });
  }

  ngOnDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
    this.source?.close();
  }

  private jitter(i: Instrument): void {
    const vol = Math.max(0.0005, Math.abs(i.changePct) / 100 + 0.003);
    const prevClose = i.price - i.change;
    const price = i.price + (this.random() - 0.5) * Math.abs(i.price) * vol;
    i.price = price;
    i.change = price - prevClose;
    i.changePct = prevClose === 0 ? 0 : (i.change / Math.abs(prevClose)) * 100;
    i.history = [...i.history.slice(1), price];
  }

  private random(): number {
    const values = new Uint32Array(1);
    globalThis.crypto.getRandomValues(values);
    return values[0] / 0xffffffff;
  }

  private clamp(n: number, lo: number, hi: number): number {
    return Math.min(hi, Math.max(lo, n));
  }

  private round(n: number, dp: number): number {
    const f = 10 ** dp;
    return Math.round(n * f) / f;
  }

  private fearGreedLabel(score: number): string {
    if (score < 25) return 'Extreme Fear';
    if (score < 45) return 'Fear';
    if (score < 55) return 'Neutral';
    if (score < 75) return 'Greed';
    return 'Extreme Greed';
  }
}
