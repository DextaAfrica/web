import type { ReactNode } from "react";
import type { Route } from "next";
import Link from "next/link";
import { cn } from "@/lib/cn";

export interface ActionLinkProps {
  href: Route | { pathname: string; hash?: string } | string;
  children: ReactNode;
  external?: boolean | undefined;
  onClick?: (() => void) | undefined;
  className?: string | undefined;
}

const LINK_CLASSES =
  "group inline-flex w-fit items-center gap-0.5 text-body-md font-medium text-brand-primary transition-colors hover:underline";

const ARROW_CLASSES =
  "size-5.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

/**
 * Standardized editorial CTA link with animated diagonal arrow.
 */
export function ActionLink({
  href,
  children,
  external = false,
  onClick,
  className,
}: ActionLinkProps) {
  const content = (
    <>
      <span>{children}</span>
      <img
        src="/images/brand/arrow-up-right.svg"
        alt=""
        aria-hidden="true"
        width={22}
        height={22}
        className={ARROW_CLASSES}
      />
    </>
  );

  if (external || typeof href === "string") {
    const strHref = typeof href === "string" ? href : href.pathname;
    if (
      external ||
      strHref.startsWith("tel:") ||
      strHref.startsWith("mailto:") ||
      strHref.startsWith("http")
    ) {
      return (
        <a
          href={strHref}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          onClick={onClick}
          className={cn(LINK_CLASSES, className)}
        >
          {content}
        </a>
      );
    }
  }

  return (
    <Link
      href={href as Route}
      {...(onClick ? { onClick } : {})}
      className={cn(LINK_CLASSES, className)}
    >
      {content}
    </Link>
  );
}
