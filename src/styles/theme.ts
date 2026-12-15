/**
 * DextaAfrica Design System Theme
 * Three-state semantic theme architecture (`default` | `light` | `dark`)
 * backed by CSS custom properties defined in `src/app/globals.css`.
 */
export const THEME_MODES = ["default", "light", "dark"] as const;
export type ThemeMode = (typeof THEME_MODES)[number];

export const theme = {
  colors: {
    background: "var(--color-background)",
    foreground: "var(--color-foreground)",
    surface: {
      DEFAULT: "var(--color-surface)",
      muted: "var(--color-surface-muted)",
      subtle: "var(--color-surface-subtle)",
      dark: "var(--color-surface-dark)",
      cardDark: "var(--color-surface-card-dark)",
    },
    brand: {
      primary: "var(--color-brand-primary)",
      primaryHover: "var(--color-brand-primary-hover)",
      primaryForeground: "var(--color-brand-primary-foreground)",
      secondary: "var(--color-brand-secondary)",
      secondaryForeground: "var(--color-brand-secondary-foreground)",
      accent: "var(--color-brand-primary)",
    },
    text: {
      primary: "var(--color-text-primary)",
      secondary: "var(--color-text-secondary)",
      muted: "var(--color-text-muted)",
      inverse: "var(--color-text-inverse)",
      onDarkMuted: "var(--color-text-on-dark-muted)",
    },
    border: {
      subtle: "var(--color-border-subtle)",
      DEFAULT: "var(--color-border-subtle)",
      strong: "var(--color-border-strong)",
      dark: "var(--color-border-dark)",
    },
    status: {
      success: "#16A34A",
      danger: "#FF0000",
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
} as const;

export type AppTheme = typeof theme;
