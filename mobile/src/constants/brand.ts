/**
 * MediScan brand tokens, taken from the logo:
 * navy #0B2545, teal #0F9D8F, mint #5EEAD4, coral #F97362.
 */
export const Brand = {
  navy: '#0B2545',
  navyLight: '#13335A',
  teal: '#0F9D8F',
  /** Teal dark enough for white text and links (meets 4.5:1 contrast). */
  tealDark: '#0C8075',
  tealTint: '#ECFAF8',
  mint: '#5EEAD4',
  coral: '#F97362',

  background: '#F8FAFC',
  surface: '#FFFFFF',
  border: '#E2E8F0',
  inputBorder: '#CBD5E1',
  text: '#0B2545',
  textMuted: '#475569',
  placeholder: '#94A3B8',

  danger: '#B42318',
  dangerTint: '#FDE6E1',
} as const;

export const BrandFonts = {
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extraBold: 'Manrope_800ExtraBold',
} as const;

export const Radius = {
  input: 14,
  button: 16,
  card: 18,
} as const;
