/**
 * DextaAfrica Design System Theme
 * Three-state semantic theme architecture (`default` | `light` | `dark`)
 * backed by CSS custom properties defined in `src/app/globals.css`.
 */
export const THEME_MODES = ["default", "light", "dark"] as const;
export type ThemeMode = (typeof THEME_MODES)[number];

export const themePalettes: Record<
  ThemeMode,
  {
    background: string;
    foreground: string;
    surface: string;
    surfaceMuted: string;
    surfaceSubtle: string;
    surfaceDark: string;
    surfaceCardDark: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    textInverse: string;
    borderSubtle: string;
    borderStrong: string;
  }
> = {
  default: {
    background: "#FFFFFF",
    foreground: "#0B0B0B",
    surface: "#FFFFFF",
    surfaceMuted: "#F4F3F1",
    surfaceSubtle: "#E4E1DC",
    surfaceDark: "#0B0B0B",
    surfaceCardDark: "#171717",
    textPrimary: "#0B0B0B",
    textSecondary: "#5F5B57",
    textMuted: "#9A9590",
    textInverse: "#FFFFFF",
    borderSubtle: "#E4E1DC",
    borderStrong: "#9A9590",
  },
  light: {
    background: "#FFFFFF",
    foreground: "#0B0B0B",
    surface: "#FFFFFF",
    surfaceMuted: "#F6F5F3",
    surfaceSubtle: "#EAE7E2",
    surfaceDark: "#F4F3F1",
    surfaceCardDark: "#FFFFFF",
    textPrimary: "#0B0B0B",
    textSecondary: "#5F5B57",
    textMuted: "#8B8680",
    textInverse: "#0B0B0B",
    borderSubtle: "#E4E1DC",
    borderStrong: "#9A9590",
  },
  dark: {
    background: "#0B0B0B",
    foreground: "#F5F4F2",
    surface: "#121212",
    surfaceMuted: "#181818",
    surfaceSubtle: "#242424",
    surfaceDark: "#0B0B0B",
    surfaceCardDark: "#171717",
    textPrimary: "#F5F4F2",
    textSecondary: "#B8B3AD",
    textMuted: "#847F79",
    textInverse: "#0B0B0B",
    borderSubtle: "#262626",
    borderStrong: "#4A4744",
  },
};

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
