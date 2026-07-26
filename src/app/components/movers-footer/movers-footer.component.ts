import { Component, inject } from '@angular/core';
import { UiService } from '../../services/ui.service';

interface Mover {
  sym: string;
  pct: string;
}

/**
 * Bottom market-movers bar, reproducing the real .movers-bar markup (styled by
 * demo.css). Static demo movers; all links/chips open the demo popup.
 */
@Component({
  selector: 'gmd-movers-footer',
  standalone: true,
  template: `
    <footer class="movers-bar">
      <button type="button" class="movers-section movers-gain" aria-label="View all top gainers" (click)="ui.openPopup()">
        <div class="movers-label">&#9650; Top Gainers <span class="movers-view-all">View all</span></div>
        <div class="movers-chips">
          @for (m of gainers; track m.sym) {
            <div class="mover-chip up"><span class="mover-sym">{{ m.sym }}</span> {{ m.pct }}</div>
          }
        </div>
      </button>

      <div class="movers-center">
        <span class="movers-copy">&copy; {{ year }} GMD</span>
        @for (l of links; track l) {
          <span class="movers-legal-sep">&middot;</span>
          <button type="button" class="movers-legal-link" (click)="ui.openPopup()">{{ l }}</button>
        }
      </div>

      <button type="button" class="movers-section movers-loss" aria-label="View all top losers" (click)="ui.openPopup()">
        <div class="movers-chips">
          @for (m of losers; track m.sym) {
            <div class="mover-chip down"><span class="mover-sym">{{ m.sym }}</span> {{ m.pct }}</div>
          }
        </div>
        <div class="movers-label"><span class="movers-view-all">View all</span> Top Losers &#9660;</div>
      </button>
    </footer>
  `,
  styles: [`
    /* The gainers/losers sections and the legal links are <button>s (a11y), but
       must look like the real .movers-section / links. Strip native button
       chrome only; layout stays with demo.css. */
    .movers-section {
      appearance: none;
      border: none;
      background: none;
      font: inherit;
      color: inherit;
      text-align: inherit;
      cursor: pointer;
    }
    .movers-legal-link {
      border: none;
      background: none;
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
  `]
})
export class MoversFooterComponent {
  ui = inject(UiService);
  readonly year = new Date().getFullYear();

  gainers: Mover[] = [
    { sym: 'SMCI', pct: '+19.84%' },
    { sym: 'ARWR', pct: '+19.03%' },
    { sym: 'NG', pct: '+10.30%' },
    { sym: 'WAB', pct: '+10.04%' },
    { sym: 'PAG', pct: '+9.93%' },
  ];
  losers: Mover[] = [
    { sym: 'RILY', pct: '-23.85%' },
    { sym: 'MAAS', pct: '-17.46%' },
    { sym: 'PEGA', pct: '-16.00%' },
    { sym: 'BMI', pct: '-13.16%' },
    { sym: 'NAVN', pct: '-11.57%' },
  ];
  links = ['About', "What's New", 'Guide', 'How Markets Move', 'Privacy'];
}
