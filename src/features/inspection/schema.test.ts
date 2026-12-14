import { describe, expect, it } from "vitest";
import { inspectionSchema } from "./schema";

describe("inspectionSchema", () => {
  it("accepts a complete valid inspection request", () => {
    const parsed = inspectionSchema.safeParse({
      project: "dexta-residences-lekki",
      preferredDate: "2026-12-20",
      preferredTime: "11:00",
      attendees: "2",
      fullName: "Chidi Nwosu",
      email: "chidi@example.com",
      phone: "+2348012345678",
      message: "Interested in a 3-bedroom unit.",
      website: "",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects missing required fields and invalid email", () => {
    const parsed = inspectionSchema.safeParse({
      project: "",
      preferredDate: "",
      preferredTime: "",
      attendees: "",
      fullName: "A",
      email: "invalid-email",
      phone: "123",
    });
    expect(parsed.success).toBe(false);
  });

  it("rejects bot submissions filling the honeypot field", () => {
    const parsed = inspectionSchema.safeParse({
      project: "dexta-residences-lekki",
      preferredDate: "2026-12-20",
      preferredTime: "11:00",
      attendees: "1",
      fullName: "Bot User",
      email: "bot@example.com",
      phone: "+2348012345678",
      website: "https://spam.example",
    });
    expect(parsed.success).toBe(false);
  });
});
