export const Colors = {
  light: {
    text: '#1E293B',
    muted: '#64748B',
    background: '#F8FAFC',
    card: '#FFFFFF',
    border: '#E2E8F0',
    primary: '#4F6D8A',
    onPrimary: '#FFFFFF',
    danger: '#DC2626',
    dangerBg: '#FEE2E2',
    dangerText: '#991B1B',
    warningBg: '#FEF3C7',
    warningText: '#92400E',
    successBg: '#DCFCE7',
    successText: '#166534',
  },
  dark: {
    text: '#F2F4F7',
    muted: '#9AA6B5',
    background: '#0B1220',
    card: '#182132',
    border: '#2A3446',
    primary: '#7FA4C7',
    onPrimary: '#0B1220',
    danger: '#F87171',
    dangerBg: '#451A1A',
    dangerText: '#FCA5A5',
    warningBg: '#452C12',
    warningText: '#FCD34D',
    successBg: '#143824',
    successText: '#86EFAC',
  },
} as const;

export type Theme = (typeof Colors)['light'];

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const FontSize = {
  small: 13,
  body: 16,
  title: 20,
  hero: 28,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  pill: 999,
} as const;
