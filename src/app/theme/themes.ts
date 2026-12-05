export type ThemeId = 'midnight-cyan' | 'daylight-cyan';

export interface Theme {
  readonly id: ThemeId;
  readonly label: string;
  readonly dark: boolean;
}

export const THEMES: readonly Theme[] = [
  { id: 'midnight-cyan', label: 'Midnight Cyan', dark: true },
  { id: 'daylight-cyan', label: 'Daylight Cyan', dark: false },
];

export const DEFAULT_THEME: ThemeId = 'midnight-cyan';

export const THEME_STORAGE_KEY = 'codening-theme';
