import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { createVariants, type VariantProps } from "@/lib/variants";
import { Eyebrow, Heading, Text } from "./typography";

const sectionVariants = createVariants({
  base: "relative w-full",
  variants: {
    surface: {
      white: "bg-background text-foreground",
      dark: "bg-surface-dark text-text-inverse",
      muted: "bg-surface-muted text-foreground",
    },
    spacing: {
      none: "py-0",
      sm: "py-12 sm:py-16",
      md: "py-16 sm:py-24 lg:py-28",
      lg: "py-20 sm:py-28 lg:py-32",
    },
    bordered: {
      true: "border-t border-border-subtle",
      false: "",
    },
  },
  defaultVariants: {
    surface: "white",
    spacing: "md",
    bordered: false,
  },
});

export interface SectionProps
  extends HTMLAttributes<HTMLElement>, VariantProps<typeof sectionVariants> {}

export function Section({
  surface,
  spacing,
  bordered,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn(sectionVariants({ surface, spacing, bordered }), className)} {...props}>
      {children}
    </section>
  );
}

export interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode | undefined;
  action?: ReactNode | undefined;
  layout?: "split" | "stacked" | undefined;
  tone?: "light" | "dark" | undefined;
  className?: string | undefined;
}

/**
 * Canonical section header used across all pages to keep eyebrow, display heading,
 * lead copy, and action alignment consistent.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  layout = "split",
  tone = "light",
  className,
}: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        layout === "split" && "lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <div className="flex flex-col gap-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading as="h2" size="xl" className={cn("font-normal", isDark && "text-text-inverse")}>
          {title}
        </Heading>
      </div>

      {(description || action) && (
        <div className={cn("flex flex-col gap-4", layout === "split" && "lg:items-end")}>
          {description && (
            <Text variant="lead" className={cn("max-w-110.75", isDark && "text-text-onDarkMuted")}>
              {description}
            </Text>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
