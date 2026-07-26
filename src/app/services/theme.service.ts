import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  public theme = signal<'dark' | 'light'>(this.getInitialTheme());

  constructor() {
    this.applyTheme(this.theme());
  }

  public toggleTheme() {
    const next = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    localStorage.setItem('gmd-theme', next);
    this.applyTheme(next);
  }

  private getInitialTheme(): 'dark' | 'light' {
    const saved = localStorage.getItem('gmd-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia?.('(prefers-color-scheme: light)')?.matches) {
      return 'light';
    }
    return 'dark';
  }

  private applyTheme(t: 'dark' | 'light') {
    document.documentElement.dataset['dashTheme'] = t;
  }
}
