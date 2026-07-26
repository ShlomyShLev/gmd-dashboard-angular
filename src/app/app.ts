import { Component, computed, inject } from '@angular/core';
import { MarketDataService } from './services/market-data.service';
import { AppHeaderComponent } from './components/app-header/app-header.component';
import { StatusStripComponent } from './components/status-strip/status-strip.component';
import { MarketCardComponent } from './components/market-card/market-card.component';
import { GaugeCardComponent } from './components/gauge-card/gauge-card.component';
import { MarketMoodComponent } from './components/market-mood/market-mood.component';
import { AffiliatePanelComponent } from './components/affiliate-panel/affiliate-panel.component';
import { MoversFooterComponent } from './components/movers-footer/movers-footer.component';
import { NavDrawerComponent } from './components/nav-drawer/nav-drawer.component';
import { DemoPopupComponent } from './components/demo-popup/demo-popup.component';

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

@Component({
  selector: 'gmd-root',
  standalone: true,
  imports: [
    AppHeaderComponent,
    StatusStripComponent,
    MarketCardComponent,
    GaugeCardComponent,
    MarketMoodComponent,
    AffiliatePanelComponent,
    MoversFooterComponent,
    NavDrawerComponent,
    DemoPopupComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private data = inject(MarketDataService);

  categories = computed(() => this.data.snapshot().categories);
  vix = this.data.vix;
  fearGreed = this.data.fearGreed;
  live = this.data.live;

  vixFraction = computed(() => clamp01((this.vix().value - 9) / (45 - 9)));
  fgFraction = computed(() => clamp01(this.fearGreed().score / 100));

  // Static demo gauge fractions (fixed reference values, like the Vue build).
  vix50Fraction = (17.38 - 9) / (45 - 9);
  putCallFraction = (0.81 - 0.4) / (1.2 - 0.4);

  // VIX: low is calm (green) -> high is stressed (red).
  vixColor = computed(() => {
    const f = this.vixFraction();
    if (f < 0.33) return '#4CAF50';
    if (f < 0.66) return '#FFB300';
    return '#EF5350';
  });
  // Fear & Greed: low is fear (red) -> high is greed (green).
  fgColor = computed(() => {
    const s = this.fearGreed().score;
    if (s < 45) return '#EF5350';
    if (s < 55) return '#FFB300';
    return '#4CAF50';
  });

  vixValue = computed(() => this.vix().value.toFixed(2));
  vixCenter = computed(() => this.vix().value.toFixed(1));
  vixSub = computed(() => {
    const c = this.vix().change;
    return `${c <= 0 ? '▼' : '▲'} ${Math.abs(c).toFixed(2)} today`;
  });
  vixSubClass = computed<'up' | 'down'>(() => (this.vix().change <= 0 ? 'up' : 'down'));

  fgScore = computed(() => String(this.fearGreed().score));
  fgLabel = computed(() => this.fearGreed().label);
  fgSubClass = computed<'up' | 'down' | 'flat'>(() => {
    const s = this.fearGreed().score;
    if (s >= 55) return 'up';
    if (s < 45) return 'down';
    return 'flat';
  });
}
