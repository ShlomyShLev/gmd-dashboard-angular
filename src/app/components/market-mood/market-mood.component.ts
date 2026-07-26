import { Component, inject } from '@angular/core';
import { UiService } from '../../services/ui.service';

interface Cell {
  label: string;
  value: number;
  rating: string;
  tone: 'fear' | 'greed' | 'neutral';
}

@Component({
  selector: 'gmd-market-mood',
  standalone: true,
  template: `
    <div class="card cat-mood">
      <div class="mood-card">
        <div class="mood-header">
          <span class="mood-title">MARKET MOOD</span>
        </div>
        <div class="mood-grid">
          @for (c of cells; track c.label) {
            <div class="mood-cell">
              <div class="mood-cell-label">
                {{ c.label }}
                <button type="button" class="info-btn" [attr.aria-label]="'About ' + c.label" (click)="uiService.openPopup()">ⓘ</button>
              </div>
              <div class="mood-cell-right">
                <div class="mood-cell-val">{{ c.value }}</div>
                <div class="mood-cell-rating" [class]="c.tone">{{ c.rating }}</div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class MarketMoodComponent {
  uiService = inject(UiService);

  cells: Cell[] = [
    { label: 'Momentum', value: 39, rating: 'Fear', tone: 'fear' },
    { label: 'Breadth', value: 19, rating: 'Extreme Fear', tone: 'fear' },
    { label: 'Junk Bonds', value: 56, rating: 'Greed', tone: 'greed' },
    { label: 'Safe Haven', value: 67, rating: 'Greed', tone: 'greed' },
  ];
}
