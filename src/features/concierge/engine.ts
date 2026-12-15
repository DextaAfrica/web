import { INSPECTION_CONTACT } from "@/features/inspection/config";
import type { ConciergeResponse } from "./schema";

const DEFAULT_SUGGESTIONS = [
  "Pricing & payment plans",
  "Book a site inspection",
  "Title & documentation",
  "Speak to human support",
];

/**
 * Domain-grounded Dexta Africa Virtual Advisor response engine.
 * Answers property, pricing, documentation, inspection, and support queries
 * using verified company and development data.
 */
export function generateConciergeReply(message: string, pagePath?: string): ConciergeResponse {
  const q = message.toLowerCase();

  if (
    q.includes("human") ||
    q.includes("support") ||
    q.includes("agent") ||
    q.includes("call") ||
    q.includes("whatsapp")
  ) {
    return {
      reply: `You can reach a dedicated Dexta Africa advisor directly on ${INSPECTION_CONTACT.phoneDisplay} (Call & WhatsApp), email ${INSPECTION_CONTACT.email}, or visit our Lekki Peninsula II office.`,
      suggestions: ["Book a site inspection", "Explore D’Lodge Apartment", "View all properties"],
      action: {
        label: "Chat on WhatsApp",
        href: INSPECTION_CONTACT.whatsappHref,
        external: true,
      },
    };
  }

  if (
    q.includes("lodge") ||
    q.includes("bedroom") ||
    q.includes("price") ||
    q.includes("pricing") ||
    q.includes("payment") ||
    q.includes("plan") ||
    q.includes("cost")
  ) {
    return {
      reply:
        "D’Lodge Apartment in Lekki Peninsula II offers 1-Bedroom (₦85,000,000) and 2-Bedroom (₦105,000,000) residences with a 6-month 0% interest payment plan and C of O documentation. Entry allocations across our portfolio start from ₦20M.",
      suggestions: ["View D’Lodge details", "Book a site inspection", "Compare other projects"],
      action: {
        label: "View D’Lodge Apartment",
        href: "/projects/d-lodge",
      },
    };
  }

  if (q.includes("lennox")) {
    return {
      reply:
        "D’Lennox Residential in Lekki Peninsula II features 1 & 2-Bedroom apartments with Governor’s Consent, starting from a ₦20M initial deposit and milestone-based payment options.",
      suggestions: ["Book D’Lennox inspection", "Title & documentation", "Speak to human support"],
      action: {
        label: "View D’Lennox Residential",
        href: "/projects/d-lennox",
      },
    };
  }

  if (
    q.includes("inspect") ||
    q.includes("visit") ||
    q.includes("tour") ||
    q.includes("schedule") ||
    q.includes("book")
  ) {
    const projectSlug = pagePath?.startsWith("/projects/")
      ? pagePath.replace("/projects/", "")
      : undefined;
    return {
      reply:
        "We host guided physical and virtual site inspections Monday through Saturday (9:00 AM – 5:00 PM). Our team walks you through the site, infrastructure progress, and title documents.",
      suggestions: ["Title & documentation", "Pricing & payment plans", "Speak to human support"],
      action: {
        label: "Book an Inspection",
        href: projectSlug ? `/book-inspection?project=${projectSlug}` : "/book-inspection",
      },
    };
  }

  if (
    q.includes("title") ||
    q.includes("doc") ||
    q.includes("c of o") ||
    q.includes("consent") ||
    q.includes("legal") ||
    q.includes("survey")
  ) {
    return {
      reply:
        "Every Dexta Africa development carries verified documentation—such as a Certificate of Occupancy (C of O), Governor’s Consent, or Registered Survey—and we encourage independent legal verification before commitment.",
      suggestions: ["Read buyer's guide", "Book a site inspection", "Speak to human support"],
      action: {
        label: "Read Buyer’s Guide",
        href: "/insights/how-to-buy-property-in-nigeria",
      },
    };
  }

  if (
    q.includes("location") ||
    q.includes("where") ||
    q.includes("lagos") ||
    q.includes("ogun") ||
    q.includes("office") ||
    q.includes("address")
  ) {
    return {
      reply:
        "Our active developments span Lekki Peninsula II and the Ketu-Epe Expressway in Lagos, plus Kobape Road and Ala-Ijebu in Ogun State. Our head office is at House 6a, Block 28, Road 14, Garba Mohammed Lawal Ave, Lekki Peninsula II, Lagos.",
      suggestions: ["View all properties", "Book a site inspection", "Speak to human support"],
      action: {
        label: "Explore All Properties",
        href: "/projects",
      },
    };
  }

  return {
    reply:
      "Welcome to Dexta Africa. I can help with property pricing, payment plans, title documentation, or scheduling a private site inspection across our Lagos and Ogun developments.",
    suggestions: DEFAULT_SUGGESTIONS,
    action: {
      label: "Explore Properties",
      href: "/projects",
    },
  };
}
