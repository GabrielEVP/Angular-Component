import { Injectable, signal, effect } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private _theme = signal<Theme>('dark');

  public readonly theme = this._theme.asReadonly();

  constructor() {
    this.initializeTheme();

    effect(() => {
      this.applyTheme(this._theme());
    });
  }

  private initializeTheme(): void {
    const savedTheme = localStorage.getItem('cashly-theme') as Theme | null;

    if (savedTheme) {
      this._theme.set(savedTheme);
    } else {
      this._theme.set('dark');
      localStorage.setItem('cashly-theme', 'dark');
    }
  }

  private applyTheme(theme: Theme): void {
    const root = document.documentElement;

    root.classList.remove('light', 'dark');

    root.classList.add(theme);

    localStorage.setItem('cashly-theme', theme);
  }

  public toggleTheme(): void {
    const newTheme = this._theme() === 'dark' ? 'light' : 'dark';
    this._theme.set(newTheme);
  }

  public setTheme(theme: Theme): void {
    this._theme.set(theme);
  }

  public isDark(): boolean {
    return this._theme() === 'dark';
  }

  public isLight(): boolean {
    return this._theme() === 'light';
  }
}
