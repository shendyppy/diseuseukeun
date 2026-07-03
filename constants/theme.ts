/**
 * DiSeuseuhKeun — Design System (Phase 1)
 * Teal + Slate palette, Plus Jakarta Sans + JetBrains Mono.
 * Mirrors the tokens defined in the Phase 1 design doc.
 */

export const colors = {
  // Primary · Teal (600 is the brand ★)
  teal: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#14b8a6',
    600: '#0d9488',
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a',
  },
  // Neutral · Slate
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  // Semantic
  success: '#16a34a',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#0ea5e9',

  // Surfaces / misc
  canvas: '#eef1f5',
  white: '#ffffff',
  hairline: '#eef2f6',
} as const;

export const brand = {
  primary: colors.teal[600],
  primaryDark: colors.teal[700],
  ink: colors.slate[900],
} as const;

/** Font family keys — resolved to the loaded @expo-google-fonts names. */
export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
  monoRegular: 'JetBrainsMono_400Regular',
  monoMedium: 'JetBrainsMono_500Medium',
  monoSemibold: 'JetBrainsMono_600SemiBold',
} as const;

/** Type scale from the Tipografi panel. */
export const type = {
  display: { fontFamily: fonts.extrabold, fontSize: 28, letterSpacing: -0.84 }, // 28/800, -.03em
  title: { fontFamily: fonts.bold, fontSize: 20, letterSpacing: -0.4 }, // 20/700, -.02em
  body: { fontFamily: fonts.medium, fontSize: 15, color: colors.slate[700] }, // 15/500
  caption: { fontFamily: fonts.medium, fontSize: 12, color: colors.slate[500] }, // 12/500
  mono: { fontFamily: fonts.monoSemibold, fontSize: 17, color: colors.teal[600] }, // harga/berat
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 26,
  '3xl': 34,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 14,
  xl: 16,
  '2xl': 20,
  card: 28,
  phone: 44,
  pill: 999,
} as const;

/** Elevation presets (iOS shadow + Android elevation). */
export const shadows = {
  card: {
    shadowColor: '#0f172a',
    shadowOpacity: 0.14,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 6,
  },
  soft: {
    shadowColor: '#0f172a',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  primary: {
    shadowColor: colors.teal[600],
    shadowOpacity: 0.55,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
} as const;

/**
 * Order status → badge palette. One entry per state in the PRD R3 state machine.
 * Keys are stable identifiers; `label` is the Bahasa Indonesia display text.
 */
export type OrderStatus =
  | 'menunggu_jemput'
  | 'kurir_ditugaskan'
  | 'sudah_dijemput'
  | 'sudah_ditimbang'
  | 'sedang_dicuci'
  | 'sedang_disetrika'
  | 'siap_diantar'
  | 'dalam_pengantaran'
  | 'terkirim'
  | 'selesai'
  | 'dibatalkan';

export const statusBadge: Record<OrderStatus, { label: string; bg: string; fg: string }> = {
  menunggu_jemput: { label: 'Menunggu Jemput', bg: '#f1f5f9', fg: '#475569' },
  kurir_ditugaskan: { label: 'Kurir Ditugaskan', bg: '#e0f2fe', fg: '#0369a1' },
  sudah_dijemput: { label: 'Sudah Dijemput', bg: '#ccfbf1', fg: '#0f766e' },
  sudah_ditimbang: { label: 'Sudah Ditimbang', bg: '#fef3c7', fg: '#b45309' },
  sedang_dicuci: { label: 'Sedang Dicuci', bg: '#ccfbf1', fg: '#0f766e' },
  sedang_disetrika: { label: 'Sedang Disetrika', bg: '#ccfbf1', fg: '#0f766e' },
  siap_diantar: { label: 'Siap Diantar', bg: '#d1fae5', fg: '#047857' },
  dalam_pengantaran: { label: 'Dalam Pengantaran', bg: '#e0f2fe', fg: '#0369a1' },
  terkirim: { label: 'Terkirim', bg: '#dcfce7', fg: '#15803d' },
  selesai: { label: 'Selesai', bg: '#16a34a', fg: '#ffffff' },
  dibatalkan: { label: 'Dibatalkan', bg: '#fee2e2', fg: '#b91c1c' },
};
