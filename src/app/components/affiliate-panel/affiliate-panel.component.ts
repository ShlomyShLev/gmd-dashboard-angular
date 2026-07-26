import { Component } from '@angular/core';

/**
 * The single sponsored panel. Only partner in this demo is the live product,
 * gmdmarkets.com. Styled as a card (cat-partners accent) to match the grid.
 */
@Component({
  selector: 'gmd-affiliate-panel',
  standalone: true,
  template: `
    <div class="card cat-partners promo">
      <div class="promo-body">
        <span class="promo-eyebrow">Live version</span>
        <span class="promo-title">See it stream live, free</span>
        <a class="promo-cta" href="https://gmdmarkets.com" target="_blank" rel="noopener">
          Open gmdmarkets.com <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <a class="promo-logo-link" href="https://gmdmarkets.com" target="_blank" rel="noopener" aria-label="gmdmarkets.com">
        <img class="promo-logo" src="/img/gmd_glass.jpg" alt="Global Markets Dashboard" />
      </a>
    </div>
  `,
  styles: [`
    .promo {
      display: flex; flex-direction: row; align-items: center;
      justify-content: space-between; gap: var(--sp-md);
      padding: var(--sp-sm) var(--sp-md); overflow: hidden;
    }
    .promo-body { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .promo-eyebrow {
      font-family: var(--font-mono); font-size: var(--dt-xs); letter-spacing: 0.12em;
      text-transform: uppercase; color: var(--md-primary, #7cc7ff);
    }
    .promo-title {
      font-family: var(--font-body); font-size: 1rem; font-weight: 700;
      color: var(--md-on-surface); line-height: 1.2;
    }
    .promo-cta {
      align-self: flex-start; display: inline-flex; align-items: center; gap: 6px;
      margin-top: 4px; padding: 7px 14px; border-radius: var(--shape-full, 999px);
      background: var(--md-primary, #7cc7ff); color: #04121b;
      font-family: var(--font-body); font-weight: 600; font-size: var(--dt-xs);
      text-decoration: none; transition: filter 0.15s ease;
    }
    .promo-cta:hover { filter: brightness(1.08); }
    /* Logo fits the card's existing height; never grows the card. */
    .promo-logo-link { flex-shrink: 0; display: flex; align-items: center; height: 100%; }
    .promo-logo {
      height: 100%; max-height: 96px; width: auto; object-fit: contain;
      border-radius: var(--shape-sm, 8px);
    }
  `]
})
export class AffiliatePanelComponent {}
