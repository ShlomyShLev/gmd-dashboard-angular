import { Component, input } from '@angular/core';
import { Category } from '../../models/market';
import { InstrumentRowComponent } from '../instrument-row/instrument-row.component';

@Component({
  selector: 'gmd-market-card',
  standalone: true,
  imports: [InstrumentRowComponent],
  template: `
    <!-- Real .card structure (no flip): accent bar + head + divider + rows -->
    <div class="card" [class]="category().cssClass">
      <div class="card-head">
        <span class="card-title">{{ category().title }}</span>
        <span class="card-badge">{{ category().badge }}</span>
      </div>
      <div class="hdivider"></div>
      <div class="inst-list">
        @for (inst of category().instruments; track inst.id) {
          <gmd-instrument-row [instrument]="inst" />
        }
      </div>
    </div>
  `
})
export class MarketCardComponent {
  category = input.required<Category>();
}
