import { Component, inject } from '@angular/core';
import { UiService } from '../../services/ui.service';

/**
 * The status strip beneath the header. Reproduces the real .status-strip markup
 * (styled by demo.css) with static demo values; every chip opens the demo popup.
 */
@Component({
  selector: 'gmd-status-strip',
  standalone: true,
  template: `
    <div class="status-strip risk-on" id="status-strip">
      <div class="ss-top-row">
        <div class="ss-regime">
          <span class="ss-regime-dot"></span>
          <span class="ss-regime-label">Global Market</span>
          <span class="ss-regime-val">RISK-ON</span>
        </div>
        <button class="ss-reset-view" type="button" aria-label="Reset layout" (click)="ui.openPopup()">
          <span class="ss-reset-icon" aria-hidden="true">&#9638;</span>
          <span class="ss-reset-label">Reset view</span>
        </button>
      </div>

      <div class="ss-items">
        <button type="button" class="ss-item ss-streak" aria-label="Visit streak" (click)="ui.openPopup()">
          <svg class="ss-streak-flame" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
          <span class="ss-streak-count">5</span>
        </button>

        <div class="ss-item ss-sessions">
          <div class="ss-session closed"><span class="ss-session-dot"></span><span class="ss-session-name">US</span><span class="ss-session-status">CLOSED</span></div>
          <div class="ss-session closed"><span class="ss-session-dot"></span><span class="ss-session-name">EU</span><span class="ss-session-status">CLOSED</span></div>
          <div class="ss-session closed"><span class="ss-session-dot"></span><span class="ss-session-name">ASIA</span><span class="ss-session-status">CLOSED</span></div>
        </div>

        <div class="ss-item">
          <span class="ss-key">Futures</span>
          <span class="ss-val">mixed</span>
        </div>

        <div class="ss-item ss-aimood">
          <button class="ss-aimood-btn" type="button" aria-label="Open AI Mood commentary" (click)="ui.openPopup()">
            <span class="ss-aimood-glyph" aria-hidden="true">&#10022;</span>
            <span class="ss-aimood-label">AI Mood</span>
            <span class="ss-aimood-pulse" aria-hidden="true"></span>
          </button>
        </div>

        <div class="ss-item ss-cal ss-sec">
          <button class="ss-cal-btn" type="button" aria-label="Open sector heatmap" (click)="ui.openPopup()">
            <svg class="ss-cal-glyph ss-sec-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
            <span class="ss-cal-label">Sectors</span>
          </button>
        </div>

        <div class="ss-item ss-event">
          <span class="ss-key">Next Major Event</span>
          <div class="ss-event-right">
            <div class="ss-event-badge">
              <span class="ss-event-dot"></span>
              <span class="ss-event-name">CLAIMS</span>
            </div>
            <button class="info-btn" type="button" aria-label="About this event" (click)="ui.openPopup()">&#9432;</button>
            <span class="ss-event-sep">&middot;</span>
            <span class="ss-event-when">Today 08:30 ET</span>
          </div>
        </div>

        <div class="ss-item ss-cal">
          <button class="ss-cal-btn" type="button" aria-label="Open economic calendar" (click)="ui.openPopup()">
            <svg class="ss-cal-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            <span class="ss-cal-label">Calendar</span>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Chips are <button>s here (each opens the demo popup) but must look like the
       real ss- items. Strip native button chrome; visuals come from demo.css. */
    .ss-item,
    .ss-reset-view {
      border: none;
      background: none;
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
  `]
})
export class StatusStripComponent {
  ui = inject(UiService);
}
