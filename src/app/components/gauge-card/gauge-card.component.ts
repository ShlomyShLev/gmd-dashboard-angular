import { Component, computed, inject, input } from '@angular/core';
import { UiService } from '../../services/ui.service';

@Component({
  selector: 'gmd-gauge-card',
  standalone: true,
  template: `
    <div class="card" [class]="cssClass()">
      <div class="gauge-card">
        <div class="gauge-label">
          {{ title() }}
          <button type="button" class="info-btn" aria-label="About this gauge" (click)="uiService.openPopup()">ⓘ</button>
        </div>
        <div class="gauge-wrap">
          <svg class="gauge-arc" viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg">
            <path d="M10,65 A55,55 0 0,1 110,65" fill="none" stroke="#1C2A33" stroke-width="8" stroke-linecap="round" />
            <path
              d="M10,65 A55,55 0 0,1 110,65"
              fill="none"
              [attr.stroke]="arcColor()"
              stroke-width="8"
              stroke-linecap="round"
              [attr.stroke-dasharray]="ARC_LEN"
              [style.stroke-dashoffset]="dashOffset()"
              class="gauge-arc-value"
            />
            <text
              [attr.x]="60"
              [attr.y]="58"
              text-anchor="middle"
              font-family="Roboto Mono, monospace"
              font-size="13"
              font-weight="700"
              [attr.fill]="arcColor()"
            >
              {{ centerLabel() }}
            </text>
          </svg>
          <div class="gauge-info">
            <div class="gauge-val">{{ value() }}</div>
            <div class="gauge-sub" [class]="subClass()">{{ sub() }}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .gauge-arc-value {
      transition: stroke-dashoffset var(--md-duration-medium, 300ms) cubic-bezier(0.2, 0, 0, 1);
    }
    .gauge-sub.up {
      color: var(--gain, #4ddb8a);
    }
    .gauge-sub.down {
      color: var(--loss, #ff8a8a);
    }
  `]
})
export class GaugeCardComponent {
  uiService = inject(UiService);

  cssClass = input.required<string>();
  arcId = input.required<string>();
  title = input.required<string>();
  value = input.required<string>();
  centerLabel = input.required<string>();
  sub = input.required<string>();
  subClass = input<'up' | 'down' | 'flat' | undefined>();
  arcColor = input.required<string>();
  fraction = input.required<number>();

  ARC_LEN = 172;
  dashOffset = computed(() => this.ARC_LEN * (1 - Math.min(1, Math.max(0, this.fraction()))));
}
