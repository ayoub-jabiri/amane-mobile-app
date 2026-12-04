import type { ReportBand } from "@/types";

/** Design tokens from the sketch: calm paper background, navy for trust, orange for action. */
export const colors = {
  navy: "#2F5468",
  navyDark: "#22404F",
  navySoft: "#DCE6EB",
  orange: "#F28C28",
  orangeDark: "#D9741A",
  peach: "#FFF0E2",
  paper: "#F8F6F1",
  mint: "#E7EFEB",
  mintDark: "#4F7A68",
  /** Orange text on light backgrounds (the raw orange fails contrast for body text). */
  accent: "#A8501A",
  white: "#FFFFFF",
  ink: "#1E2B33",
  muted: "#5A6872",
  subtle: "#8A969E",
  border: "#E7E1D6",
  danger: "#B3261E",
  dangerSoft: "#FBE9E7",
  success: "#2E7D5B",
  overlay: "rgba(20, 32, 40, 0.45)",
} as const;

/** Map bubbles: warmer and darker as the band rises. 1-2 never appears (threshold 3) but stays mapped. */
export const bandColors: Record<ReportBand, string> = {
  "1-2": "#F7C08A",
  "3-5": "#F2A35B",
  "6-10": "#E07A1F",
  "11+": "#A8501A",
};

export const bandRank: Record<ReportBand, number> = { "1-2": 1, "3-5": 2, "6-10": 3, "11+": 4 };

export const spacing = { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28, xxxl: 40 } as const;

export const radius = { sm: 10, md: 14, lg: 20, xl: 28, pill: 999 } as const;

export const fonts = {
  regular: "Tajawal_400Regular",
  medium: "Tajawal_500Medium",
  bold: "Tajawal_700Bold",
  extraBold: "Tajawal_800ExtraBold",
} as const;

/** Tajawal sits high in its box: generous line heights keep Arabic diacritics from clipping. */
export const typography = {
  display: { fontFamily: fonts.extraBold, fontSize: 32, lineHeight: 44 },
  title: { fontFamily: fonts.extraBold, fontSize: 24, lineHeight: 34 },
  heading: { fontFamily: fonts.bold, fontSize: 18, lineHeight: 27 },
  body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 25 },
  bodyStrong: { fontFamily: fonts.bold, fontSize: 16, lineHeight: 25 },
  small: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 21 },
  smallStrong: { fontFamily: fonts.bold, fontSize: 14, lineHeight: 21 },
  caption: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 18 },
  eyebrow: { fontFamily: fonts.bold, fontSize: 12, lineHeight: 18, letterSpacing: 0.4 },
} as const;

export type TextVariant = keyof typeof typography;

/** Smallest comfortable touch target (WCAG 2.5.8 / platform guidelines). */
export const MIN_TOUCH = 44;

export const shadow = {
  card: {
    shadowColor: "#1E2B33",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  raised: {
    shadowColor: "#1E2B33",
    shadowOpacity: 0.16,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
} as const;
