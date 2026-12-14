import type { ClassValue } from "clsx";
import { cn } from "./cn";

type VariantRecord = Record<string, Record<string, ClassValue>>;

type VariantValue<T> = keyof T extends "true" | "false"
  ? boolean
  : keyof T extends "true"
    ? boolean
    : keyof T;

type VariantSelection<V extends VariantRecord> = {
  [K in keyof V]?: VariantValue<V[K]> | undefined;
};

interface CompoundVariant<V extends VariantRecord> {
  variants: VariantSelection<V>;
  className: ClassValue;
}

export interface VariantConfig<V extends VariantRecord> {
  base?: ClassValue;
  variants: V;
  compoundVariants?: CompoundVariant<V>[];
  defaultVariants?: VariantSelection<V>;
}

export type VariantProps<T> = T extends (props?: infer P) => string
  ? Omit<NonNullable<P>, "className">
  : never;

/**
 * Type-safe, zero-dependency variant class builder.
 */
export function createVariants<V extends VariantRecord>(config: VariantConfig<V>) {
  return (props?: VariantSelection<V> & { className?: ClassValue | undefined }): string => {
    const resolved: Record<string, unknown> = {
      ...config.defaultVariants,
      ...props,
    };

    const variantClasses: ClassValue[] = [];

    for (const key of Object.keys(config.variants) as Array<keyof V>) {
      const selected = resolved[key as string];
      if (selected != null) {
        const slot = config.variants[key]?.[String(selected)];
        if (slot) variantClasses.push(slot);
      }
    }

    if (config.compoundVariants) {
      for (const compound of config.compoundVariants) {
        const matches = (Object.keys(compound.variants) as Array<keyof V>).every(
          (key) => resolved[key as string] === compound.variants[key],
        );
        if (matches) {
          variantClasses.push(compound.className);
        }
      }
    }

    return cn(config.base, variantClasses, props?.className);
  };
}
