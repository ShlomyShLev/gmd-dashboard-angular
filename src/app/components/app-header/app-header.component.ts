import { Component, inject, input } from '@angular/core';
import { UiService } from '../../services/ui.service';
import { ThemeService } from '../../services/theme.service';

/**
 * Top app bar: leading hamburger (opens the nav drawer), brand block, a live
 * feed chip, and the light/dark theme toggle. Custom-styled (the real dashboard
 * header is not part of the demo.css subset) but visually matched to it.
 */
@Component({
  selector: 'gmd-app-header',
  standalone: true,
  template: `
    <header class="topbar">
      <div class="topbar-lead">
        <button type="button" class="menu-btn" aria-label="Open menu" (click)="ui.toggleDrawer()">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
            <path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
          </svg>
        </button>
        <span class="brand-mark">GMD</span>
        <div class="brand-text">
          <span class="brand-name">Global Markets Dashboard</span>
          <span class="brand-sub">Demo · Angular</span>
        </div>
      </div>

      <div class="topbar-trail">
        <span class="feed-chip" [attr.data-live]="live()">
          <span class="feed-dot" aria-hidden="true"></span>
          {{ live() ? 'LIVE (DEMO)' : 'CONNECTING' }}
        </span>
        <button type="button" class="theme-toggle" [attr.aria-label]="'Switch to ' + (theme.theme() === 'dark' ? 'light' : 'dark') + ' mode'" (click)="theme.toggleTheme()">
          <span class="material-symbols-outlined" aria-hidden="true">{{ theme.theme() === 'dark' ? 'light_mode' : 'dark_mode' }}</span>
        </button>
      </div>
    </header>
  `,
  styles: [`
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--sp-md);
      padding: var(--sp-sm) var(--sp-lg);
      background: var(--md-surf-1);
      border-bottom: 1px solid var(--md-outline-var);
    }
    .topbar-lead { display: flex; align-items: center; gap: var(--sp-md); min-width: 0; }
    .menu-btn {
      display: inline-flex; align-items: center; justify-content: center;
      width: 40px; height: 40px; border: none; border-radius: var(--shape-full, 999px);
      background: transparent; color: var(--md-on-surface-var); cursor: pointer;
    }
    .menu-btn:hover { background: var(--md-surface-container-high, rgba(255, 255, 255, 0.06)); color: var(--md-on-surface); }
    .brand-mark {
      display: inline-flex; align-items: center; justify-content: center;
      width: 38px; height: 38px; border-radius: var(--shape-sm, 8px);
      background: rgba(77, 208, 225, 0.12); color: var(--md-primary, #7cc7ff);
      font-family: var(--font-mono); font-weight: 700; font-size: 0.8rem; flex-shrink: 0;
    }
    .brand-text { display: flex; flex-direction: column; min-width: 0; }
    .brand-name {
      font-family: var(--font-body); font-weight: 700; color: var(--md-on-surface);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .brand-sub {
      font-family: var(--font-body); font-size: var(--dt-xs); letter-spacing: 0.06em;
      text-transform: uppercase; color: var(--md-primary, #7cc7ff);
    }
    .topbar-trail { display: flex; align-items: center; gap: var(--sp-md); }
    .feed-chip {
      display: inline-flex; align-items: center; gap: var(--sp-sm); padding: 4px 10px;
      border-radius: var(--shape-full, 999px); border: 1px solid var(--md-outline-var);
      font-family: var(--font-mono); font-size: var(--dt-xs); letter-spacing: 0.08em;
      color: var(--md-on-surface-var);
    }
    .feed-chip[data-live='true'] { color: var(--gain, #4ddb8a); }
    .feed-dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
    .feed-chip[data-live='true'] .feed-dot { animation: feed-pulse 1.8s ease-in-out infinite; }
    @keyframes feed-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
    .theme-toggle {
      display: inline-flex; align-items: center; justify-content: center;
      width: 40px; height: 40px; border: none; border-radius: var(--shape-full, 999px);
      background: transparent; color: var(--md-on-surface-var); cursor: pointer;
    }
    .theme-toggle:hover { background: var(--md-surface-container-high, rgba(255, 255, 255, 0.06)); color: var(--md-on-surface); }
    .theme-toggle .material-symbols-outlined { font-size: 22px; }
    @media (max-width: 600px) { .brand-text { display: none; } }
  `]
})
export class AppHeaderComponent {
  ui = inject(UiService);
  theme = inject(ThemeService);
  live = input.required<boolean>();
}
