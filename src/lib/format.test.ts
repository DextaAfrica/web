import { describe, expect, it } from "vitest";
import { formatDate, formatNaira, slugify, truncate } from "./format";

describe("format utilities", () => {
  it("formats Naira amounts concisely", () => {
    expect(formatNaira(20_000_000)).toBe("₦20M");
    expect(formatNaira(1_500_000_000)).toBe("₦1.5B");
  });

  it("formats dates deterministically", () => {
    expect(formatDate("2026-11-03")).toBe("3 Nov 2026");
  });

  it("slugifies and truncates strings cleanly", () => {
    expect(slugify("D'Lennox Residential — Lekki!")).toBe("dlennox-residential-lekki");
    expect(truncate("Dexta Africa Real Estate", 12)).toBe("Dexta Afric…");
  });
});
