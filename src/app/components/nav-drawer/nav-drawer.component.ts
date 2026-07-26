import { Component, inject } from '@angular/core';
import { UiService } from '../../services/ui.service';

interface NavItem {
  name: string;
  icon: string; // single-path SVG "d"
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

/**
 * Demo navigation drawer. Generic menu items only (no real pages); selecting any
 * opens the demo popup, since this build has a single screen. Kept in the DOM and
 * toggled via the .open class so it slides both in and out.
 */
@Component({
  selector: 'gmd-nav-drawer',
  standalone: true,
  template: `
    <div class="nav-scrim" [class.open]="ui.isDrawerOpen()" (click)="ui.closeDrawer()"></div>
    <aside class="nav-drawer" [class.open]="ui.isDrawerOpen()" aria-label="Menu">
      <div class="nav-head">
        <span class="nav-brand">GMD</span>
        <span class="nav-brand-sub">Menu &middot; Demo</span>
        <button type="button" class="nav-close" aria-label="Close menu" (click)="ui.closeDrawer()">&#10005;</button>
      </div>
      <nav class="nav-list">
        @for (g of groups; track g.label) {
          <div class="nav-group">
            <div class="nav-group-label">{{ g.label }}</div>
            @for (item of g.items; track item.name) {
              <button type="button" class="nav-item" (click)="pick()">
                <svg class="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path [attr.d]="item.icon" />
                </svg>
                <span>{{ item.name }}</span>
              </button>
            }
          </div>
        }
      </nav>
    </aside>
  `,
  styles: [`
    .nav-scrim {
      position: fixed; inset: 0; z-index: 900; background: rgba(0, 0, 0, 0.55);
      opacity: 0; pointer-events: none; transition: opacity 0.25s ease;
    }
    .nav-scrim.open { opacity: 1; pointer-events: auto; }
    .nav-drawer {
      position: fixed; inset: 0 auto 0 0; z-index: 901;
      width: min(320px, 86vw); max-width: 86vw;
      display: flex; flex-direction: column; padding: var(--sp-md);
      background: var(--md-surf-1); border-right: 1px solid var(--md-outline-var);
      overflow-y: auto; transform: translateX(-104%);
      transition: transform 0.32s cubic-bezier(0.2, 0.9, 0.2, 1);
    }
    .nav-drawer.open { transform: translateX(0); }
    .nav-head { display: flex; align-items: center; gap: var(--sp-sm); padding: var(--sp-sm) var(--sp-sm) var(--sp-md); }
    .nav-brand { font-family: var(--font-mono); font-weight: 700; color: var(--md-primary, #4dd0e1); }
    .nav-brand-sub {
      flex: 1; font-family: var(--font-body); font-size: var(--dt-xs); letter-spacing: 0.06em;
      text-transform: uppercase; color: var(--md-on-surface-var);
    }
    .nav-close { background: none; border: none; color: var(--md-on-surface-var); font-size: 1rem; cursor: pointer; }
    .nav-group { margin-bottom: var(--sp-md); }
    .nav-group-label {
      font-family: var(--font-body); font-size: var(--dt-xs); font-weight: 700;
      letter-spacing: 0.12em; text-transform: uppercase; color: var(--md-on-surface-var);
      padding: var(--sp-sm) var(--sp-sm) 4px;
    }
    .nav-item {
      display: flex; align-items: center; gap: 10px; width: 100%; text-align: left;
      padding: 10px 12px; border: none; border-radius: var(--shape-md, 12px);
      background: none; color: var(--md-on-surface); font-family: var(--font-body);
      font-size: var(--dt-md); cursor: pointer;
    }
    .nav-item:hover { background: var(--md-surf-3, rgba(255, 255, 255, 0.06)); }
    .nav-item-icon { width: 18px; height: 18px; flex-shrink: 0; color: var(--md-primary, #4dd0e1); }
  `]
})
export class NavDrawerComponent {
  ui = inject(UiService);

  groups: NavGroup[] = [
    {
      label: 'Dashboard',
      items: [
        { name: 'Overview', icon: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z' },
        { name: 'Markets', icon: 'M3 3v18h18M7 13l3-3 3 3 5-6' },
        { name: 'Watchlist', icon: 'M12 3l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6L3.3 9.4l6-.9z' },
        { name: 'Screener', icon: 'M3 4h18l-7 8v6l-4 2v-8z' },
      ],
    },
    {
      label: 'Insights',
      items: [
        { name: 'News', icon: 'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5' },
        { name: 'Calendar', icon: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4' },
        { name: 'Alerts', icon: 'M6 9a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10.5 21a2 2 0 0 0 3 0' },
      ],
    },
    {
      label: 'Account',
      items: [
        { name: 'Portfolio', icon: 'M12 3a9 9 0 1 0 9 9h-9z' },
        { name: 'Settings', icon: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6' },
        { name: 'About', icon: 'M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 16v-4M12 8h.01' },
      ],
    },
  ];

  pick(): void {
    this.ui.closeDrawer();
    this.ui.openPopup('This is a demo, so the menu items are not wired up. The full dashboard lives at gmdmarkets.com.');
  }
}
