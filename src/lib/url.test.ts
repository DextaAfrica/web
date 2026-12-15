import { describe, expect, it, vi } from "vitest";
import { buildHref, buildShareUrl, copyToClipboard } from "./url";

describe("buildHref", () => {
  it("appends non-empty query params and omits undefined/empty values", () => {
    expect(buildHref("/projects", { category: "apartments", empty: "", missing: undefined })).toBe(
      "/projects?category=apartments",
    );
  });

  it("returns base pathname when no params are active", () => {
    expect(buildHref("/book-inspection", { project: undefined })).toBe("/book-inspection");
  });
});

describe("buildShareUrl", () => {
  it("encodes URL and title for X and WhatsApp", () => {
    expect(buildShareUrl("x", "https://dextaafrica.com/insights/a", "Buy Property")).toBe(
      "https://x.com/intent/tweet?url=https%3A%2F%2Fdextaafrica.com%2Finsights%2Fa&text=Buy%20Property",
    );
    expect(buildShareUrl("linkedin", "https://dextaafrica.com/insights/a", "Buy Property")).toBe(
      "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fdextaafrica.com%2Finsights%2Fa",
    );
  });
});

describe("copyToClipboard", () => {
  it("copies text via navigator.clipboard when available", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    await expect(copyToClipboard("https://dextaafrica.com")).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith("https://dextaafrica.com");
  });
});
