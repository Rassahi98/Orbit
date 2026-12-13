// Single source of truth for design tokens.
export const colors = {
  background: '#0B1020',
  surface: '#141B34',
  surfaceAlt: '#1D2748',
  primary: '#6C8CFF',
  onPrimary: '#0B1020',
  text: '#F3F5FF',
  textMuted: '#9AA4C7',
  border: '#2A3560',
  danger: '#FF6B6B',
  success: '#4ADE80',
} as const;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;

export const radius = { sm: 8, md: 12, lg: 20 } as const;

export const typography = {
  title: { fontSize: 26, fontWeight: '700', lineHeight: 32 },
  heading: { fontSize: 18, fontWeight: '600', lineHeight: 24 },
  body: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  caption: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
  button: { fontSize: 16, fontWeight: '600', lineHeight: 22 },
} as const;

/** Minimum touch target: 44pt (iOS) / 48dp (Android). We use the larger. */
export const TOUCH_TARGET = 48;

export const theme = { colors, spacing, radius, typography, TOUCH_TARGET };
export type Theme = typeof theme;
