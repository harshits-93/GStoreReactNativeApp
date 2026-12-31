/**
 * Centralized design tokens for GStore — "Teal + Coral" selected design (Option 01).
 * Usage: import theme from "@/theme/theme"; then theme.colors.primary, theme.spacing.lg, etc.
 * Components must consume these — never hardcode hex values or raw sizes.
 *
 * Color roles (from the design handoff):
 * - Deep teal (primaryDark) anchors the brand and header.
 * - Teal (primary) supports navigation, icons and selected controls.
 * - Coral (accent) is reserved for primary CTAs and attention states.
 */

const theme = {
  colors: {
    primary: "#267C78", // teal — selected controls, navigation, icons
    primaryDark: "#145B5B", // deep teal — app header / brand identity
    accent: "#E97965", // coral — primary CTA / emphasis (with white text)
    background: "#F5F3EF", // warm page canvas
    surface: "#FFFFFF", // cards / sheets
    field: "#FBFCFA", // input background
    textPrimary: "#193B3A", // main text
    textSecondary: "#6F8581", // helper text / metadata
    textOnPrimary: "#FFFFFF", // text on teal/coral fills
    border: "#DCE7E3", // dividers / input borders
    primaryTint: "#E6F1EF", // soft teal — selected chips / active sections
    accentTint: "#FBE9E4", // soft coral — avatars, callouts, light emphasis
    success: "#287A57",
    warning: "#A8752B",
    error: "#B94B46",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
  // Prebuilt margin/padding style objects — use as theme.margin.lg, theme.padding.xl.
  // Same scale as spacing; add to a style array: [styles.card, theme.margin.lg]
  margin: {
    xs: { margin: 4 },
    sm: { margin: 8 },
    md: { margin: 12 },
    base: { margin: 16 },
    lg: { margin: 20 },
    xl: { margin: 24 },
    xxl: { margin: 32 },
  },
  padding: {
    xs: { padding: 4 },
    sm: { padding: 8 },
    md: { padding: 12 },
    base: { padding: 16 },
    lg: { padding: 20 },
    xl: { padding: 24 },
    xxl: { padding: 32 },
  },
  radius: {
    input: 9, // inputs / small controls
    card: 14, // cards / tiles
    button: 999, // pill-shaped buttons
    pill: 999, // badges / chips
  },

  typography: {
    h1: { fontSize: 28, lineHeight: 34, fontWeight: "700" },
    h2: { fontSize: 22, lineHeight: 28, fontWeight: "600" },
    h3: { fontSize: 18, lineHeight: 24, fontWeight: "600" },
    body: { fontSize: 16, lineHeight: 22, fontWeight: "400" },
    label: { fontSize: 14, lineHeight: 18, fontWeight: "500" },
    caption: { fontSize: 12, lineHeight: 16, fontWeight: "400" },
  },
} as const;

// Type of the keys inside theme.typography ("h1" | "h2" | ... ) — used by AppText's variant prop.
export type TextVariant = keyof typeof theme.typography;

export default theme;
