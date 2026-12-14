/**
 * DextaAfrica Design System Theme
 * Mapped 1:1 to Figma variables in `BOOK AN INSPECTION — Refined` (node 3332:4809).
 */
export const theme = {
  colors: {
    background: "#FFFFFF",
    foreground: "#0B0B0B",
    surface: {
      DEFAULT: "#FFFFFF",
      muted: "#F4F3F1",
      subtle: "#E4E1DC",
      dark: "#0B0B0B",
      cardDark: "#171717",
    },
    brand: {
      primary: "#FF0000",
      primaryHover: "#D90000",
      primaryForeground: "#FFFFFF",
      secondary: "#171717",
      secondaryForeground: "#FFFFFF",
      accent: "#FF0000",
    },
    text: {
      primary: "#0B0B0B",
      secondary: "#5F5B57",
      muted: "#9A9590",
      inverse: "#FFFFFF",
      onDarkMuted: "rgba(255, 255, 255, 0.72)",
    },
    border: {
      subtle: "#E4E1DC",
      DEFAULT: "#E4E1DC",
      strong: "#9A9590",
      dark: "rgba(255, 255, 255, 0.18)",
    },
    status: {
      success: "#16A34A",
      warning: "#D97706",
      danger: "#FF0000",
      info: "#2563EB",
    },
  },
  fontFamily: {
    sans: ['"Neue Montreal"', '"DM Sans"', "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
    display: ['"Neue Montreal"', '"DM Sans"', "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
    mono: ["var(--font-mono)", "JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
  },
  fontSize: {
    "display-xl": [
      "clamp(2.5rem, 4.5vw + 1rem, 5rem)",
      { lineHeight: "1", letterSpacing: "-0.015em" },
    ],
    "display-lg": [
      "clamp(2.25rem, 3.8vw + 0.75rem, 3.75rem)",
      { lineHeight: "1", letterSpacing: "-0.015em" },
    ],
    "heading-xl": [
      "clamp(1.875rem, 2.5vw + 0.75rem, 2.75rem)",
      { lineHeight: "1.14", letterSpacing: "-0.01em" },
    ],
    "heading-lg": [
      "clamp(1.375rem, 1.4vw + 0.75rem, 1.875rem)",
      { lineHeight: "1.2", letterSpacing: "-0.01em" },
    ],
    "heading-md": ["1.25rem", { lineHeight: "1.3", letterSpacing: "0" }],
    "heading-sm": ["1.25rem", { lineHeight: "1.3", letterSpacing: "0" }],
    "body-lg": ["1.125rem", { lineHeight: "1.55" }],
    "body-md": ["1rem", { lineHeight: "1.625" }],
    "body-sm": ["0.875rem", { lineHeight: "1.57" }],
    caption: ["0.875rem", { lineHeight: "1.28" }],
  },
  borderRadius: {
    none: "0px",
    xs: "0.125rem",
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    full: "9999px",
  },
  boxShadow: {
    xs: "0 1px 2px 0 rgb(11 11 11 / 0.05)",
    sm: "0 2px 8px -2px rgb(11 11 11 / 0.08), 0 1px 2px 0 rgb(11 11 11 / 0.04)",
    md: "0 8px 24px -4px rgb(11 11 11 / 0.10), 0 2px 6px -1px rgb(11 11 11 / 0.05)",
    lg: "0 20px 48px -8px rgb(11 11 11 / 0.16), 0 4px 12px -2px rgb(11 11 11 / 0.08)",
  },
  spacing: {
    "section-sm": "clamp(3rem, 5vw, 4.5rem)",
    "section-md": "clamp(5rem, 8vw, 8rem)",
    "section-lg": "clamp(6rem, 10vw, 10rem)",
  },
} as const;

export type AppTheme = typeof theme;
