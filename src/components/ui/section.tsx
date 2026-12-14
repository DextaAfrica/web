import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { createVariants, type VariantProps } from "@/lib/variants";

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
