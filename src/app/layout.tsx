import type { Viewport } from "next";
import type { ReactNode } from "react";
import { RouteTracker } from "@/components/analytics/route-tracker";
import { ScrollProgressBar } from "@/components/ui";
import { ConciergeWidget } from "@/features/concierge";
import { constructMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata = constructMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="default" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&display=swap"
        />
      </head>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <ScrollProgressBar />
        <RouteTracker />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xs focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-brand-primaryForeground focus:shadow-md"
        >
          Skip to main content
        </a>
        {children}
        <ConciergeWidget />
      </body>
    </html>
  );
}
