export type NavTab = 'home' | 'genres' | 'watchlist' | 'search' | 'settings';

export type GlassThemePreset = 'aqua' | 'dark';
export type SubtitlePreference = 'id' | 'en' | 'off';

export interface AppPreferences {
  glassTheme: GlassThemePreset;
  subtitle: SubtitlePreference;
  isProActive: boolean;
  redeemedCode: string | null;
}

export const DEFAULT_PREFERENCES: AppPreferences = {
  glassTheme: 'aqua',
  subtitle: 'id',
  isProActive: false,
  redeemedCode: null,
};
