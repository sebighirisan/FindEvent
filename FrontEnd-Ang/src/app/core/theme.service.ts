import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';

export type AppTheme = 'dark' | 'light' | 'system';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'app-theme';
  private readonly document = inject(DOCUMENT);
  private mediaQuery: MediaQueryList | null = null;
  private mediaHandler?: (event: MediaQueryListEvent) => void;

  initTheme(): void {
    const stored = this.getStoredTheme();
    this.applyTheme(stored ?? 'system');
  }

  getTheme(): AppTheme {
    return this.getStoredTheme() ?? 'system';
  }

  applyTheme(theme: AppTheme): void {
    localStorage.setItem(this.storageKey, theme);
    this.detachSystemListener();

    if (theme === 'system') {
      this.applyResolvedTheme(this.resolveSystemTheme());
      this.attachSystemListener();
      return;
    }

    this.applyResolvedTheme(theme);
  }

  private applyResolvedTheme(theme: 'dark' | 'light'): void {
    this.document.documentElement.setAttribute('data-theme', theme);
  }

  private resolveSystemTheme(): 'dark' | 'light' {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  private attachSystemListener(): void {
    this.mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
    this.mediaHandler = (event: MediaQueryListEvent) => {
      this.applyResolvedTheme(event.matches ? 'light' : 'dark');
    };
    this.mediaQuery.addEventListener('change', this.mediaHandler);
  }

  private detachSystemListener(): void {
    if (!this.mediaQuery || !this.mediaHandler) return;
    this.mediaQuery.removeEventListener('change', this.mediaHandler);
    this.mediaHandler = undefined;
    this.mediaQuery = null;
  }

  private getStoredTheme(): AppTheme | null {
    const raw = localStorage.getItem(this.storageKey);
    if (raw === 'dark' || raw === 'light' || raw === 'system') return raw;
    return null;
  }
}

