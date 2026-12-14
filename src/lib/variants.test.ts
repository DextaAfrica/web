import { describe, expect, it } from "vitest";
import { createVariants } from "./variants";

describe("createVariants", () => {
  const pill = createVariants({
    base: "inline-flex px-3",
    variants: {
      tone: {
        neutral: "bg-surface-muted text-text-primary",
        brand: "bg-brand-primary text-brand-primaryForeground",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      tone: "neutral",
      fullWidth: false,
    },
  });

  it("applies default variants", () => {
    expect(pill()).toContain("bg-surface-muted");
  });

  it("handles boolean variants", () => {
    expect(pill({ fullWidth: true })).toContain("w-full");
  });

  it("resolves Tailwind conflicts via tailwind-merge", () => {
    const result = pill({ className: "px-6" });
    expect(result).toContain("px-6");
    expect(result).not.toContain("px-3");
  });
});
