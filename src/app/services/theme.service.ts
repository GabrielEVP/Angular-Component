import { Injectable, signal, effect } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  // Default to dark mode as per requirements
  private _theme = signal<Theme>('dark');

  public readonly theme = this._theme.asReadonly();

  constructor() {
    // Initialize theme on service creation
    this.initializeTheme();

    // Apply theme changes to document
    effect(() => {
      this.applyTheme(this._theme());
    });
  }

  private initializeTheme(): void {
    // Check localStorage for saved preference
    const savedTheme = localStorage.getItem('cashly-theme') as Theme | null;

    if (savedTheme) {
      this._theme.set(savedTheme);
    } else {
      // Default to dark mode (PRIMARY theme)
      this._theme.set('dark');
      localStorage.setItem('cashly-theme', 'dark');
    }
  }

  private applyTheme(theme: Theme): void {
    const root = document.documentElement;

    // Remove existing theme classes
    root.classList.remove('light', 'dark');

    // Add new theme class
    root.classList.add(theme);

    // Save to localStorage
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
