import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { createVariants, type VariantProps } from "@/lib/variants";

const containerVariants = createVariants({
  base: "mx-auto w-full px-5 sm:px-8 lg:px-16",
  variants: {
    size: {
      sm: "max-w-3xl",
      md: "max-w-5xl",
      lg: "max-w-6xl",
      xl: "max-w-360",
      full: "max-w-none",
    },
  },
  defaultVariants: {
    size: "xl",
  },
});

export interface ContainerProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {}

export function Container({ size, className, children, ...props }: ContainerProps) {
  return (
    <div className={cn(containerVariants({ size }), className)} {...props}>
      {children}
    </div>
  );
}
