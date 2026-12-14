"use client";

import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/cn";

const CONTROL_BASE = [
  "w-full rounded-none border border-border-subtle bg-surface px-4 text-body-md text-text-primary",
  "placeholder:text-text-muted transition-colors duration-150",
  "hover:border-border-strong",
  "focus-visible:border-2 focus-visible:border-text-primary focus-visible:outline-none",
  "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60",
  "aria-invalid:border aria-invalid:border-status-danger",
];

export interface FieldProps {
  label: string;
  hint?: string | undefined;
  error?: string | undefined;
  required?: boolean | undefined;
  className?: string | undefined;
  children: (a11yProps: {
    id: string;
    "aria-invalid": boolean | undefined;
    "aria-describedby": string | undefined;
  }) => ReactNode;
}

/**
 * Accessible form field wrapper wiring `htmlFor`, `aria-invalid`, and `aria-describedby`.
 */
export function Field({ label, hint, error, required, className, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-body-sm font-medium text-text-primary">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-brand-primary">
            *
          </span>
        )}
      </label>

      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
      })}

      {error && (
        <p id={errorId} role="alert" className="text-body-sm text-status-danger">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={hintId} className="text-body-sm text-text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(CONTROL_BASE, "h-14", className)} {...props} />;
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        className={cn(
          CONTROL_BASE,
          "h-14 appearance-none pr-11 has-[option[value='']:checked]:text-text-muted",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <img
        src="/images/inspection/icon-chevron.svg"
        alt=""
        aria-hidden="true"
        width={20}
        height={20}
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2"
      />
    </div>
  );
}

export function Textarea({
  className,
  rows = 5,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      rows={rows}
      className={cn(CONTROL_BASE, "min-h-40 resize-y p-4", className)}
      {...props}
    />
  );
}
