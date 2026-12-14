/**
 * Font Configuration
 * Drop Figma brand .woff2 files into `src/assets/fonts/` and wire `next/font/local`
 * here to bind `--font-sans`, `--font-display`, and `--font-mono` with zero external requests.
 */
export const fontVariables = {
  sans: "--font-sans",
  display: "--font-display",
  mono: "--font-mono",
} as const;
