import { describe, expect, it } from "vitest";
import { generateConciergeReply } from "./engine";
import { conciergeRequestSchema } from "./schema";

describe("conciergeRequestSchema", () => {
  it("accepts a valid message and optional pagePath", () => {
    const parsed = conciergeRequestSchema.safeParse({
      message: "What is the price of D’Lodge Apartment?",
      pagePath: "/projects/d-lodge",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects empty messages", () => {
    const parsed = conciergeRequestSchema.safeParse({ message: "   " });
    expect(parsed.success).toBe(false);
  });
});

describe("generateConciergeReply", () => {
  it("returns D’Lodge pricing and action link for pricing queries", () => {
    const res = generateConciergeReply("Tell me about pricing and payment plans");
    expect(res.reply).toContain("₦85,000,000");
    expect(res.action?.href).toBe("/projects/d-lodge");
  });

  it("pre-fills inspection link when user is on a project detail page", () => {
    const res = generateConciergeReply("I want to book an inspection", "/projects/d-lodge");
    expect(res.action?.href).toBe("/book-inspection?project=d-lodge");
  });

  it("provides direct WhatsApp handoff for human support", () => {
    const res = generateConciergeReply("Can I speak to human support?");
    expect(res.action?.external).toBe(true);
    expect(res.action?.href).toContain("wa.me");
  });
});
