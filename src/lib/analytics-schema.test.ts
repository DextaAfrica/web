import { describe, expect, it } from "vitest";
import { analyticsEventSchema } from "./analytics-schema";

describe("analyticsEventSchema", () => {
  it("accepts a valid typed interaction event", () => {
    const parsed = analyticsEventSchema.safeParse({
      event: "property_filter_change",
      path: "/projects",
      properties: { category: "apartments", count: 3, featured: true },
      timestamp: "2026-12-15T03:45:00.000Z",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects unknown event names", () => {
    const parsed = analyticsEventSchema.safeParse({
      event: "unknown_event",
      path: "/",
    });
    expect(parsed.success).toBe(false);
  });

  it("rejects empty path", () => {
    const parsed = analyticsEventSchema.safeParse({
      event: "cta_click",
      path: "",
    });
    expect(parsed.success).toBe(false);
  });
});
