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

  it('defaults to brand-navy and sets data-theme attribute when storage is empty', () => {
    const service = freshService();

    expect(service.theme()).toBe('brand-navy');
    expect(document.documentElement.dataset['theme']).toBe('brand-navy');
  });

  it('falls back to default for unknown stored value', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'not-a-theme');

    const service = freshService();

    expect(service.theme()).toBe(DEFAULT_THEME);
    expect(document.documentElement.dataset['theme']).toBe(DEFAULT_THEME);
  });

  it('restores valid stored theme', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'terminal-green');

    const service = freshService();

    expect(service.theme()).toBe('terminal-green');
    expect(service.isDark()).toBe(true);
    expect(document.documentElement.dataset['theme']).toBe('terminal-green');
  });

  it('setTheme updates signal, attribute and storage', () => {
    const service = freshService();

    service.setTheme('soft-mint');

    expect(service.theme()).toBe('soft-mint');
    expect(service.isDark()).toBe(false);
    expect(document.documentElement.dataset['theme']).toBe('soft-mint');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('soft-mint');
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

      expect(() => service.setTheme('deep-teal')).not.toThrow();
      expect(service.theme()).toBe('deep-teal');
      expect(document.documentElement.dataset['theme']).toBe('deep-teal');
    } finally {
      Storage.prototype.getItem = originalGet;
      Storage.prototype.setItem = originalSet;
    }
  });

  it('exposes the full theme manifest in order with unique ids', () => {
    const service = freshService();

    const expectedIds: ThemeId[] = [
      'brand-navy',
      'brand-paper',
      'midnight-cyan',
      'terminal-green',
      'slate-mono',
      'warm-sand',
      'deep-teal',
      'high-contrast',
      'soft-mint',
      'cyan-green',
    ];
    expect(service.themes.map((t) => t.id)).toEqual(expectedIds);
    expect(new Set(service.themes.map((t) => t.id)).size).toBe(THEMES.length);
    expect(service.themes.map((t) => t.label)).toEqual([
      'Brand Navy',
      'Brand Paper',
      'Midnight Cyan',
      'Terminal Green',
      'Slate Mono',
      'Warm Sand',
      'Deep Teal',
      'High Contrast',
      'Soft Mint',
      'Cyan & Green',
    ]);
    expect(service.themes.filter((t) => t.dark).map((t) => t.id)).toEqual([
      'brand-navy',
      'midnight-cyan',
      'terminal-green',
      'slate-mono',
      'deep-teal',
      'high-contrast',
    ]);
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
    }
  });
});
