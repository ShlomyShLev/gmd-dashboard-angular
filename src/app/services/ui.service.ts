import { Injectable, signal } from '@angular/core';

const DEFAULT_POPUP_MESSAGE =
  'This is a demo of the Global Markets Dashboard. Live data, drill-downs and interactive tools are available on the full version at gmdmarkets.com.';

/**
 * Shared UI state: the nav drawer's open flag and the "this is a demo" popup.
 * Any chip, gauge, or menu link calls openPopup() to explain that interactive
 * features are disabled in this demo build.
 */
@Injectable({
  providedIn: 'root'
})
export class UiService {
  public isDrawerOpen = signal<boolean>(false);
  public isPopupOpen = signal<boolean>(false);
  public popupMessage = signal<string>(DEFAULT_POPUP_MESSAGE);

  public toggleDrawer() {
    this.isDrawerOpen.update(v => !v);
  }

  public closeDrawer() {
    this.isDrawerOpen.set(false);
  }

  public openPopup(message?: string) {
    this.popupMessage.set(message ?? DEFAULT_POPUP_MESSAGE);
    this.isPopupOpen.set(true);
  }

  public closePopup() {
    this.isPopupOpen.set(false);
  }
}
