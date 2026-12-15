import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { createVariants, type VariantProps } from "@/lib/variants";

const headingVariants = createVariants({
  base: "font-display font-semibold text-text-primary text-balance",
  variants: {
    size: {
      hero: "text-[clamp(2.125rem,4.4vw,4rem)] leading-[1.04] font-medium tracking-[-0.02em] text-pretty sm:leading-[1.02]",
      "display-xl": "text-display-xl",
      "display-lg": "text-display-lg",
      xl: "text-heading-xl",
      lg: "text-heading-lg",
      md: "text-heading-md",
      sm: "text-heading-sm",
    },
  },
  defaultVariants: {
    size: "lg",
  },
});

export interface HeadingProps
  extends HTMLAttributes<HTMLHeadingElement>, VariantProps<typeof headingVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | undefined;
}

export function Heading({ as: Tag = "h2", size, className, children, ...props }: HeadingProps) {
  return (
    <Tag className={cn(headingVariants({ size }), className)} {...props}>
      {children}
    </Tag>
  );
}

const textVariants = createVariants({
  base: "font-sans text-pretty",
  variants: {
    variant: {
      lead: "text-body-lg text-text-secondary",
      body: "text-body-md text-text-secondary",
      small: "text-body-sm text-text-secondary",
      muted: "text-body-sm text-text-muted",
      caption: "text-caption text-text-muted",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

export interface TextProps extends HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
  as?: "p" | "span" | "div" | undefined;
}

export function Text({ as: Tag = "p", variant, className, children, ...props }: TextProps) {
  return (
    <Tag className={cn(textVariants({ variant }), className)} {...props}>
      {children}
    </Tag>
  );
}

export interface EyebrowProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

export function Eyebrow({ className, children, ...props }: EyebrowProps) {
  return (
    <span
      className={cn(
        "text-caption font-medium tracking-[1.12px] text-brand-primary uppercase",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
