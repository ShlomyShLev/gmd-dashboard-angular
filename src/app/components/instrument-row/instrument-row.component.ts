import { Component, computed, inject, input } from '@angular/core';
import { Instrument } from '../../models/market';
import { direction, formatPct, formatPrice } from '../../utils/format';
import { UiService } from '../../services/ui.service';
import { SparkLineComponent } from '../spark-line/spark-line.component';

@Component({
  selector: 'gmd-instrument-row',
  standalone: true,
  imports: [SparkLineComponent],
  template: `
    <div class="inst-row" [attr.data-id]="instrument().id">
      <div class="inst-left">
        <div class="inst-sym">
          {{ instrument().sym }}
          <button type="button" class="info-btn" [attr.aria-label]="'About ' + instrument().name" (click)="uiService.openPopup()">ⓘ</button>
        </div>
        <div class="inst-name">{{ instrument().name }}</div>
        <gmd-spark-line [points]="instrument().history" [dir]="dir()" />
      </div>
      <div class="inst-right">
        <div class="inst-price">{{ price() }}</div>
        <!-- every chip opens the demo popup -->
        <button type="button" class="chg-chip" [class]="dir()" (click)="uiService.openPopup()">{{ pct() }}</button>
      </div>
    </div>
  `,
  styles: [`
    /* Chips are <button> here (they trigger the demo popup) but must look exactly
       like the real .chg-chip divs. Reset native button chrome; colour/shape come
       from main-dashboard.css .chg-chip. */
    .chg-chip {
      border: none;
      cursor: pointer;
      font: inherit;
    }
  `]
})
export class InstrumentRowComponent {
  uiService = inject(UiService);
  instrument = input.required<Instrument>();

  dir = computed(() => direction(this.instrument().change));
  price = computed(() => formatPrice(this.instrument().price, this.instrument().format));
  pct = computed(() => formatPct(this.instrument().changePct));
}
