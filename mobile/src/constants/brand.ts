/**
 * MediScan brand tokens (design system).
 * Colours are taken from the MediScan logo:
 
 *
 * Every screen should import colours from here
 * instead of typing hex codes directly.
 */

// ---------- Colours ----------
export const Brand = {
  // Main logo colours
  navy: '#0B2545',       // main text and dark backgrounds (splash screen)
  navyLight: '#13335A',  // slightly lighter navy, e.g. for pressed states
  teal: '#0F9D8F',       // primary accent colour
  tealDark: '#0C8075',   // darker teal, so white text on it is readable (accessibility)
  tealTint: '#ECFAF8',   // very light teal for soft backgrounds and highlights
  mint: '#5EEAD4',       // bright accent, used sparingly
  coral: '#F97362',      // warm accent, e.g. "expiring soon" badges

  // Surfaces (backgrounds)
  background: '#F8FAFC', // app background (off-white)
  surface: '#FFFFFF',    // cards, inputs, sheets
  border: '#E2E8F0',     // thin dividers and card borders
  inputBorder: '#CBD5E1',// text input borders (a bit darker than border)

  // Text
  text: '#0B2545',       // normal text (same as navy)
  textMuted: '#475569',  // secondary text such as hints and subtitles
  placeholder: '#94A3B8',// placeholder text inside inputs

  // Status colours
  danger: '#B42318',     // errors and "expired"
  dangerTint: '#FDE6E1', // light red background behind error messages
} as const;

// ---------- Fonts ----------
// These names must match the fonts we load in app/_layout.tsx
// (from @expo-google-fonts/manrope).
export const BrandFonts = {
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extraBold: 'Manrope_800ExtraBold',
} as const;

// ---------- Corner radius ----------
// How rounded the corners of each kind of element are (in pixels).
export const Radius = {
  input: 14,  // text fields
  button: 16, // buttons
  card: 18,   // medicine cards, info cards
} as const;