"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants, Container } from "@/components/ui";
import { INSPECTION_CONTACT } from "@/features/inspection/config";
import { useScrolled } from "@/hooks/use-scrolled";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";
import { DextaLogo } from "./dexta-logo";

const NAV_LINKS = [
  { label: "Properties", href: ROUTES.PROPERTIES },
  { label: "About us", href: ROUTES.ABOUT },
  { label: "Insights", href: ROUTES.INSIGHTS },
  { label: "Contact us", href: ROUTES.CONTACT },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrolled = useScrolled(24);
  const pathname = usePathname();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) {
      dialog.showModal();
    } else if (!menuOpen && dialog.open) {
      dialog.close();
    }
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 text-text-inverse transition-all duration-300 ease-out",
        scrolled
          ? "border-b border-white/12 bg-surface-dark/90 shadow-lg backdrop-blur-xl"
          : "border-b border-white/5 bg-surface-dark",
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between gap-4 transition-[height] duration-300 ease-out",
            scrolled ? "h-16 sm:h-18" : "h-18 sm:h-20 lg:h-24",
          )}
        >
          <Link
            href={ROUTES.HOME}
            className="text-text-inverse transition-transform duration-200 hover:opacity-90"
          >
            <DextaLogo size="sm" />
          </Link>

          <div className="flex items-center gap-8 lg:gap-10">
            <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
              {NAV_LINKS.map((item) => {
                const isActive =
                  typeof item.href === "string" &&
                  (pathname === item.href || pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "relative py-2 text-[15px] leading-5 font-normal transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-brand-primary after:transition-transform after:duration-300 after:ease-out",
                      isActive
                        ? "text-text-inverse after:scale-x-100"
                        : "text-text-onDarkMuted after:scale-x-0 hover:text-text-inverse hover:after:scale-x-100",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href={ROUTES.BOOK_INSPECTION}
              onClick={() =>
                trackEvent("cta_click", { location: "header", label: "Book an Inspection" })
              }
              className={buttonVariants({
                variant: "primary",
                size: scrolled ? "sm" : "md",
                className: "hidden transition-all duration-300 sm:inline-flex",
              })}
            >
              Book an Inspection
            </Link>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="inline-flex size-11 cursor-pointer touch-manipulation items-center justify-center border border-border-dark text-text-inverse transition-colors hover:bg-white/10 md:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                className="size-5"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {/* Full-viewport mobile navigation drawer */}
      <dialog
        ref={dialogRef}
        aria-label="Mobile navigation"
        onClose={() => setMenuOpen(false)}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-surface-dark p-6 text-text-inverse backdrop:bg-black/80 sm:p-8"
      >
        <div className="animate-hero-in mx-auto flex h-full max-w-lg flex-col justify-between pb-4">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <Link href={ROUTES.HOME} onClick={() => setMenuOpen(false)}>
                <DextaLogo size="sm" />
              </Link>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                className="inline-flex size-11 cursor-pointer touch-manipulation items-center justify-center border border-white/15 text-text-onDarkMuted transition-colors hover:bg-white/10 hover:text-text-inverse"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  className="size-5"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile links" className="mt-6 flex flex-col">
              {NAV_LINKS.map((item) => {
                const isActive =
                  typeof item.href === "string" &&
                  (pathname === item.href || pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between border-b border-white/10 py-4 font-display text-heading-md font-normal transition-colors",
                      isActive
                        ? "text-brand-primary"
                        : "text-text-inverse hover:text-text-onDarkMuted",
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="text-body-sm text-text-onDarkMuted" aria-hidden="true">
                      →
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-col gap-4 pt-6">
            <Link
              href={ROUTES.BOOK_INSPECTION}
              onClick={() => setMenuOpen(false)}
              className={buttonVariants({
                variant: "primary",
                size: "lg",
                fullWidth: true,
              })}
            >
              Book an Inspection
            </Link>

            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-body-sm text-text-onDarkMuted">
              <a href={INSPECTION_CONTACT.phoneHref} className="hover:text-text-inverse">
                {INSPECTION_CONTACT.phoneDisplay}
              </a>
              <a href={INSPECTION_CONTACT.emailHref} className="hover:text-text-inverse">
                {INSPECTION_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
