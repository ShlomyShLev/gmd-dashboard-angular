import { Component, HostListener, inject } from '@angular/core';
import { UiService } from '../../services/ui.service';

/**
 * The "this is a demo" modal, opened by any chip/gauge/menu link. Scrim click
 * and Escape close it. Native <dialog> UA styles are neutralised so the scrim's
 * grid centring wins.
 */
@Component({
  selector: 'gmd-demo-popup',
  standalone: true,
  template: `
    @if (ui.isPopupOpen()) {
      <div class="demo-scrim" (click)="onScrimClick($event)">
        <dialog open class="demo-dialog" aria-labelledby="demo-title">
          <span class="demo-eyebrow">Demo</span>
          <h2 id="demo-title" class="demo-heading">Interactive feature disabled</h2>
          <p class="demo-body">{{ ui.popupMessage() }}</p>
          <div class="demo-actions">
            <a class="demo-primary" href="https://gmdmarkets.com" target="_blank" rel="noopener">
              Open gmdmarkets.com &rarr;
            </a>
            <button type="button" class="demo-secondary" (click)="ui.closePopup()">Close</button>
          </div>
        </dialog>
      </div>
    }
  `,
  styles: [`
    .demo-scrim {
      position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center;
      padding: var(--sp-lg); background: rgba(0, 0, 0, 0.6);
      animation: demo-fade 0.18s ease;
    }
    @keyframes demo-fade { from { opacity: 0; } to { opacity: 1; } }
    .demo-dialog {
      /* Neutralise the native <dialog> UA styles (position:absolute, margin:auto,
         border, Canvas colors) so the scrim's grid place-items:center centres it. */
      position: static; margin: 0; color: inherit;
      width: min(440px, 100%); display: flex; flex-direction: column; gap: var(--sp-sm);
      padding: var(--sp-lg); background: var(--md-surf-1);
      border: 1px solid var(--md-outline-var); border-radius: var(--shape-lg);
      box-shadow: 0 8px 40px rgba(0, 0, 0, 0.5);
    }
    .demo-eyebrow {
      font-family: var(--font-mono); font-size: var(--dt-xs); letter-spacing: 0.14em;
      text-transform: uppercase; color: var(--md-primary, #7cc7ff);
    }
    .demo-heading {
      font-family: var(--font-body); font-size: 1.25rem; font-weight: 700;
      color: var(--md-on-surface);
    }
    .demo-body {
      font-family: var(--font-body); font-size: var(--dt-sm); line-height: 1.5;
      color: var(--md-on-surface-var);
    }
    .demo-actions { display: flex; flex-wrap: wrap; gap: var(--sp-sm); margin-top: var(--sp-sm); }
    .demo-primary, .demo-secondary {
      padding: 10px 18px; border-radius: var(--shape-full, 999px);
      font-family: var(--font-body); font-weight: 600; font-size: var(--dt-sm);
      border: none; cursor: pointer;
    }
    .demo-primary {
      background: var(--md-primary, #7cc7ff); color: var(--md-surface, #0c1a24);
      text-decoration: none;
    }
    .demo-secondary {
      background: transparent; color: var(--md-on-surface-var);
      border: 1px solid var(--md-outline-var);
    }
  `]
})
export class DemoPopupComponent {
  ui = inject(UiService);

  onScrimClick(event: MouseEvent): void {
    // Close only when the scrim itself (not the dialog) is clicked.
    if (event.target === event.currentTarget) this.ui.closePopup();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.ui.isPopupOpen()) this.ui.closePopup();
  }
}
