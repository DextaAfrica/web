"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { buttonVariants, Container } from "@/components/ui";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";
import { DextaLogo } from "./dexta-logo";

const NAV_LINKS = [
  { label: "Properties", href: ROUTES.PROPERTIES },
  { label: "About us", href: ROUTES.ABOUT },
  { label: "Insights", href: ROUTES.INSIGHTS },
  { label: "Contact us", href: ROUTES.BOOK_INSPECTION },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrolled = useScrolled(16);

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
        "sticky top-0 z-40 text-text-inverse transition-all duration-200",
        scrolled
          ? "border-b border-white/10 bg-surface-dark/95 shadow-md backdrop-blur-md"
          : "border-b border-transparent bg-surface-dark",
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-6 lg:h-24">
          <Link href={ROUTES.HOME} className="text-text-inverse">
            <DextaLogo size="sm" />
          </Link>

          <div className="flex items-center gap-12">
            <nav aria-label="Primary navigation" className="hidden items-center gap-9 md:flex">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[15px] leading-5 font-normal text-text-inverse transition-opacity hover:opacity-75"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              href={ROUTES.BOOK_INSPECTION}
              className={buttonVariants({
                variant: "primary",
                size: "md",
                className: "hidden sm:inline-flex",
              })}
            >
              Book an Inspection
            </Link>

            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMenuOpen(true)}
              className="inline-flex size-10 items-center justify-center border border-border-dark text-text-inverse transition-colors hover:bg-white/10 md:hidden"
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

      <dialog
        ref={dialogRef}
        aria-label="Mobile navigation"
        onClose={() => setMenuOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setMenuOpen(false);
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-sm border border-border-dark bg-surface-cardDark p-6 text-text-inverse shadow-lg backdrop:bg-black/75 backdrop:backdrop-blur-xs"
      >
        <div className="flex items-center justify-between">
          <DextaLogo size="sm" />
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
            className="inline-flex size-9 items-center justify-center text-text-onDarkMuted hover:bg-white/10 hover:text-text-inverse"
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

        <div className="mt-6 flex flex-col gap-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2.5 text-body-md font-normal text-text-onDarkMuted transition-colors hover:bg-white/5 hover:text-text-inverse"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={ROUTES.BOOK_INSPECTION}
            onClick={() => setMenuOpen(false)}
            className={buttonVariants({
              variant: "primary",
              size: "md",
              fullWidth: true,
              className: "mt-3",
            })}
          >
            Book an Inspection
          </Link>
        </div>
      </dialog>
    </header>
  );
}
