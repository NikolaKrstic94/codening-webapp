export type ThemeId =
  | 'brand-navy'
  | 'brand-paper'
  | 'midnight-cyan'
  | 'terminal-green'
  | 'slate-mono'
  | 'warm-sand'
  | 'deep-teal'
  | 'high-contrast'
  | 'soft-mint'
  | 'cyan-green';

export interface Theme {
  readonly id: ThemeId;
  readonly label: string;
  readonly dark: boolean;
}

export const THEMES: readonly Theme[] = [
  { id: 'brand-navy', label: 'Brand Navy', dark: true },
  { id: 'brand-paper', label: 'Brand Paper', dark: false },
  { id: 'midnight-cyan', label: 'Midnight Cyan', dark: true },
  { id: 'terminal-green', label: 'Terminal Green', dark: true },
  { id: 'slate-mono', label: 'Slate Mono', dark: false },
  { id: 'warm-sand', label: 'Warm Sand', dark: false },
  { id: 'deep-teal', label: 'Deep Teal', dark: true },
  { id: 'high-contrast', label: 'High Contrast', dark: true },
  { id: 'soft-mint', label: 'Soft Mint', dark: false },
  { id: 'cyan-green', label: 'Cyan & Green', dark: false },
];

export const DEFAULT_THEME: ThemeId = 'brand-navy';

export const THEME_STORAGE_KEY = 'codening-theme';
