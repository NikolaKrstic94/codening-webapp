import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, Service, computed, inject, signal } from '@angular/core';
import { DEFAULT_THEME, THEMES, THEME_STORAGE_KEY, ThemeId } from './themes';

@Service()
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

  // Flips between the dark and the light theme in the manifest.
  toggle(): void {
    const next = THEMES.find((theme) => theme.dark !== this.isDark());
    if (next) {
      this.setTheme(next.id);
    }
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
    const id = this.theme();
    document.documentElement.dataset['theme'] = id;
    const color = THEMES.find((theme) => theme.id === id)?.themeColor;
    if (color) {
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
    }
  }

  private persist(id: ThemeId): void {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, id);
    } catch {
      // Storage unavailable: the theme still applies for this visit.
    }
  }
}
