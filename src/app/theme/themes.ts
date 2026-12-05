export type ThemeId = 'midnight-cyan' | 'daylight-cyan';

export interface Theme {
  readonly id: ThemeId;
  readonly label: string;
  readonly dark: boolean;
  readonly themeColor: string;
}

export const THEMES: readonly Theme[] = [
  { id: 'midnight-cyan', label: 'Midnight Cyan', dark: true, themeColor: '#060b14' },
  { id: 'daylight-cyan', label: 'Daylight Cyan', dark: false, themeColor: '#f1f5f9' },
];

export const DEFAULT_THEME: ThemeId = 'midnight-cyan';

export const THEME_STORAGE_KEY = 'codening-theme';
