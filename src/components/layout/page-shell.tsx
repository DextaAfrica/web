import type { ReactNode } from "react";
import { ClosingCtaBanner } from "./closing-cta-banner";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export interface PageShellProps {
  children: ReactNode;
  showClosingCta?: boolean | undefined;
  closingCtaTopSurface?: "white" | "muted" | undefined;
}

/**
 * Canonical outer page shell shared by all routes so header, main landmark,
 * closing CTA banner, and footer remain identical across pages.
 */
export function PageShell({
  children,
  showClosingCta = true,
  closingCtaTopSurface = "white",
}: PageShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
        {showClosingCta && <ClosingCtaBanner topSurface={closingCtaTopSurface} />}
      </main>
      <SiteFooter />
    </div>
  );
}
