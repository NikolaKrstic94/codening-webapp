import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { DEFAULT_THEME, THEMES, THEME_STORAGE_KEY, ThemeId } from './themes';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly themes = THEMES;

  readonly theme = signal<ThemeId>(DEFAULT_THEME);

  readonly isDark = computed<boolean>(
    () => THEMES.find((theme) => theme.id === this.theme())?.dark ?? false,
  );

  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.theme.set(this.readStoredTheme());
      this.applyToDocument();
    }
  }

  setTheme(id: ThemeId): void {
    this.theme.set(id);
    this.applyToDocument();
    this.persist(id);
  }

  private readStoredTheme(): ThemeId {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored !== null && THEMES.some((theme) => theme.id === stored)) {
        return stored as ThemeId;
      }
    } catch {
      // Storage unavailable (private mode, blocked): the default is fine.
    }
    return DEFAULT_THEME;
  }

  private applyToDocument(): void {
    document.documentElement.dataset['theme'] = this.theme();
  }

  private persist(id: ThemeId): void {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, id);
    } catch {
      // Storage unavailable: the theme still applies for this visit.
    }
  }
}
