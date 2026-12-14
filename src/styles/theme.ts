/**
 * DextaAfrica Design System Theme
 * Central TypeScript source for color schemes, typography, spacing, radii, and elevation.
 * Update values here to match incoming Figma design tokens.
 */
export const theme = {
  colors: {
    background: "#FAFAFB",
    foreground: "#0B0F19",
    surface: {
      DEFAULT: "#FFFFFF",
      muted: "#F3F4F6",
      subtle: "#E5E7EB",
    },
    brand: {
      primary: "#1D4ED8",
      primaryHover: "#1E40AF",
      primaryForeground: "#FFFFFF",
      secondary: "#0F172A",
      secondaryForeground: "#F8FAFC",
      accent: "#10B981",
    },
    text: {
      primary: "#0B0F19",
      secondary: "#4B5563",
      muted: "#6B7280",
      inverse: "#FFFFFF",
    },
    border: {
      subtle: "#E5E7EB",
      DEFAULT: "#D1D5DB",
      strong: "#9CA3AF",
    },
    status: {
      success: "#16A34A",
      warning: "#D97706",
      danger: "#DC2626",
      info: "#2563EB",
    },
  },
  fontFamily: {
    sans: ["var(--font-sans)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
    display: [
      "var(--font-display)",
      "Plus Jakarta Sans",
      "ui-sans-serif",
      "system-ui",
      "sans-serif",
    ],
    mono: ["var(--font-mono)", "JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
  },
  fontSize: {
    "display-xl": [
      "clamp(2.5rem, 4.5vw + 1rem, 4.5rem)",
      { lineHeight: "1.05", letterSpacing: "-0.03em" },
    ],
    "display-lg": [
      "clamp(2rem, 3.5vw + 0.75rem, 3.5rem)",
      { lineHeight: "1.08", letterSpacing: "-0.025em" },
    ],
    "heading-xl": [
      "clamp(1.75rem, 2.2vw + 0.75rem, 2.5rem)",
      { lineHeight: "1.15", letterSpacing: "-0.02em" },
    ],
    "heading-lg": [
      "clamp(1.375rem, 1.4vw + 0.75rem, 1.875rem)",
      { lineHeight: "1.2", letterSpacing: "-0.015em" },
    ],
    "heading-md": ["1.25rem", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
    "heading-sm": ["1.0625rem", { lineHeight: "1.35", letterSpacing: "-0.005em" }],
    "body-lg": ["1.125rem", { lineHeight: "1.6" }],
    "body-md": ["1rem", { lineHeight: "1.65" }],
    "body-sm": ["0.875rem", { lineHeight: "1.5" }],
    caption: ["0.75rem", { lineHeight: "1.4" }],
  },
  borderRadius: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.5rem",
    full: "9999px",
  },
  boxShadow: {
    xs: "0 1px 2px 0 rgb(11 15 25 / 0.05)",
    sm: "0 2px 8px -2px rgb(11 15 25 / 0.08), 0 1px 2px 0 rgb(11 15 25 / 0.04)",
    md: "0 8px 24px -4px rgb(11 15 25 / 0.10), 0 2px 6px -1px rgb(11 15 25 / 0.05)",
    lg: "0 20px 48px -8px rgb(11 15 25 / 0.14), 0 4px 12px -2px rgb(11 15 25 / 0.06)",
  },
  spacing: {
    "section-sm": "clamp(3rem, 5vw, 4.5rem)",
    "section-md": "clamp(4.5rem, 8vw, 7rem)",
    "section-lg": "clamp(6rem, 10vw, 9.5rem)",
  },
} as const;

export type AppTheme = typeof theme;
