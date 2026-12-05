import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { readFileSync } from 'node:fs';
import { ThemeService } from './theme.service';
import { DEFAULT_THEME, THEMES, THEME_STORAGE_KEY, ThemeId } from './themes';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  function freshService(): ThemeService {
    return TestBed.inject(ThemeService);
  }

  it('defaults to midnight-cyan and sets data-theme attribute when storage is empty', () => {
    const service = freshService();

    expect(service.theme()).toBe('midnight-cyan');
    expect(document.documentElement.dataset['theme']).toBe('midnight-cyan');
  });

  it('falls back to default for unknown stored value', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'not-a-theme');

    const service = freshService();

    expect(service.theme()).toBe(DEFAULT_THEME);
    expect(document.documentElement.dataset['theme']).toBe(DEFAULT_THEME);
  });

  it('restores valid stored theme', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'daylight-cyan');

    const service = freshService();

    expect(service.theme()).toBe('daylight-cyan');
    expect(service.isDark()).toBe(false);
    expect(document.documentElement.dataset['theme']).toBe('daylight-cyan');
  });

  it('setTheme updates signal, attribute, theme-color meta, and storage', () => {
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = '#060b14';
    document.head.appendChild(meta);
    try {
      const service = freshService();

      service.setTheme('daylight-cyan');

      expect(service.theme()).toBe('daylight-cyan');
      expect(service.isDark()).toBe(false);
      expect(document.documentElement.dataset['theme']).toBe('daylight-cyan');
      expect(meta.getAttribute('content')).toBe('#f1f5f9');
      expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('daylight-cyan');
    } finally {
      meta.remove();
    }
  });

  it('toggle flips between the dark and the light theme', () => {
    const service = freshService();

    service.toggle();

    expect(service.theme()).toBe('daylight-cyan');
    expect(service.isDark()).toBe(false);
    expect(document.documentElement.dataset['theme']).toBe('daylight-cyan');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('daylight-cyan');

    service.toggle();

    expect(service.theme()).toBe('midnight-cyan');
    expect(service.isDark()).toBe(true);
    expect(document.documentElement.dataset['theme']).toBe('midnight-cyan');
  });

  it('does not touch document or storage when rendering on the server platform', () => {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'Server' }],
    });
    document.documentElement.dataset['theme'] = 'sentinel-untouched';

    const service = TestBed.inject(ThemeService);

    expect(service.theme()).toBe(DEFAULT_THEME);
    expect(document.documentElement.dataset['theme']).toBe('sentinel-untouched');
  });

  it('survives localStorage access throwing', () => {
    const originalGet = Storage.prototype.getItem;
    const originalSet = Storage.prototype.setItem;
    Storage.prototype.getItem = () => {
      throw new Error('storage blocked');
    };
    Storage.prototype.setItem = () => {
      throw new Error('storage blocked');
    };
    try {
      const service = freshService();

      expect(service.theme()).toBe(DEFAULT_THEME);
      expect(document.documentElement.dataset['theme']).toBe(DEFAULT_THEME);

      expect(() => service.setTheme('daylight-cyan')).not.toThrow();
      expect(service.theme()).toBe('daylight-cyan');
      expect(document.documentElement.dataset['theme']).toBe('daylight-cyan');
    } finally {
      Storage.prototype.getItem = originalGet;
      Storage.prototype.setItem = originalSet;
    }
  });

  it('exposes the full theme manifest in order with unique ids', () => {
    const service = freshService();

    const expectedIds: ThemeId[] = ['midnight-cyan', 'daylight-cyan'];
    expect(service.themes.map((t) => t.id)).toEqual(expectedIds);
    expect(new Set(service.themes.map((t) => t.id)).size).toBe(THEMES.length);
    expect(service.themes.map((t) => t.label)).toEqual(['Midnight Cyan', 'Daylight Cyan']);
    expect(service.themes.filter((t) => t.dark).map((t) => t.id)).toEqual(['midnight-cyan']);
  });

  it('index.html restores the saved theme before Angular starts', () => {
    const html = readFileSync('src/index.html', 'utf8');

    const inline = html.match(/<script>([\s\S]*?)<\/script>/);
    expect(inline, 'index.html needs an inline script').not.toBeNull();
    const body = inline![1];
    expect(body).toContain(THEME_STORAGE_KEY);
    for (const theme of THEMES) {
      expect(body).toContain(`'${theme.id}'`);
    }
    expect(body).toContain('documentElement');
    expect(html.indexOf('<script>')).toBeLessThan(html.indexOf('</head>'));
    expect(html).toContain(`<html lang="en" data-theme="${DEFAULT_THEME}">`);
  });

  it('keeps the hero clipped inside the viewport at every width', () => {
    const hero = readFileSync('src/app/sections/hero/hero.scss', 'utf8');
    // The hero must clip horizontally and never use overhanging viewport widths.
    expect(hero).toMatch(/overflow-x: clip;/);
    expect(hero).not.toMatch(/100vw|120vw/);
  });

  it('disables every transition for reduced-motion users', () => {
    const styles = readFileSync('src/styles.scss', 'utf8');
    const guard = styles.slice(styles.indexOf('@media (prefers-reduced-motion'));
    // The guard must cover every element, not just body.
    expect(guard).toContain('*::after');
    expect(guard).toContain('transition: none');
  });

  it('every theme in the manifest has a stylesheet block in styles.scss', () => {
    const styles = readFileSync('src/styles.scss', 'utf8');
    for (const theme of THEMES) {
      expect(styles, `styles.scss must @use the ${theme.id} partial`).toContain(
        `@use 'styles/themes/${theme.id}'`,
      );
      const partial = readFileSync(`src/styles/themes/_${theme.id}.scss`, 'utf8');
      expect(partial, `${theme.id} partial needs a [data-theme] block`).toContain(
        `[data-theme='${theme.id}']`,
      );
      expect(partial, `${theme.id} partial must define --font-mono`).toContain('--font-mono');
    }
  });
});
