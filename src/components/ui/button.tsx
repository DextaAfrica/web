import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { createVariants, type VariantProps } from "@/lib/variants";

export const buttonVariants = createVariants({
  base: [
    "inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap select-none",
    "rounded-md transition-all duration-150 cursor-pointer",
    "disabled:pointer-events-none disabled:opacity-50",
    "active:scale-[0.98]",
  ],
  variants: {
    variant: {
      primary:
        "bg-brand-primary text-brand-primaryForeground shadow-xs hover:bg-brand-primaryHover",
      secondary: "bg-brand-secondary text-brand-secondaryForeground hover:opacity-90",
      outline: "border border-border bg-surface text-text-primary hover:bg-surface-muted",
      ghost: "bg-transparent text-text-secondary hover:bg-surface-muted hover:text-text-primary",
      link: "h-auto rounded-none px-0 text-brand-primary underline-offset-4 hover:underline active:scale-100",
    },
    size: {
      sm: "h-8 px-3 text-body-sm",
      md: "h-10 px-4 text-body-sm",
      lg: "h-12 px-6 text-body-md",
    },
    fullWidth: {
      true: "w-full",
      false: "",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
    fullWidth: false,
  },
});

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  isLoading?: boolean | undefined;
  leftIcon?: ReactNode | undefined;
  rightIcon?: ReactNode | undefined;
}

export function Button({
  variant,
  size,
  fullWidth,
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      {...props}
    >
      {isLoading ? (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
}
