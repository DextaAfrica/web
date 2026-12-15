import type { Route } from "next";

export type InsightCategory =
  "All" | "Real Estate" | "Property Investment" | "Dexta Updates" | "Legal & Titles";

export interface EditorialArticle {
  id: string;
  category: Exclude<InsightCategory, "All">;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  imageClass?: string;
  href: Route;
}

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  "All",
  "Real Estate",
  "Property Investment",
  "Dexta Updates",
  "Legal & Titles",
];

export const LEAD_INSIGHT: EditorialArticle = {
  id: "buy-property-nigeria-guide",
  category: "Real Estate",
  readTime: "8 min read",
  title: "How to Buy Property in Nigeria: What Every First-Time Buyer Should Know",
  excerpt:
    "A practical guide to title verification, Governor’s Consent, payment structures, and avoiding common pitfalls when acquiring land or residential units.",
  author: "Adaeze Okafor",
  date: "3 Nov 2026",
  image: "/images/insights/insight-wide-1.png",
  imageClass: "object-center",
  href: "/book-inspection",
};

export const SECONDARY_INSIGHTS: EditorialArticle[] = [
  {
    id: "stadium-corridor-growth",
    category: "Property Investment",
    readTime: "5 min read",
    title: "Infrastructure Catalysts: How Major Civic Landmarks Lift Nearby Property Values",
    excerpt:
      "Tracking how arterial road upgrades and civic hubs reshape residential demand across Lagos and Ogun corridors.",
    author: "Tunde Bakare",
    date: "29 Oct 2026",
    image: "/images/insights/insight-featured-1.png",
    imageClass: "object-center",
    href: "/projects",
  },
  {
    id: "modern-community-planning",
    category: "Dexta Updates",
    readTime: "4 min read",
    title: "Designing for Modern Living: The Thinking Behind Our Residential Communities",
    excerpt:
      "How natural ventilation, spatial proportion, and durable materials shape developments built for long-term comfort.",
    author: "Dexta Editorial Team",
    date: "27 Oct 2026",
    image: "/images/insights/insight-featured-2.png",
    imageClass: "object-center",
    href: "/about",
  },
];

export const WIDE_INSIGHTS: EditorialArticle[] = [
  {
    id: "lekki-epe-corridor-outlook",
    category: "Property Investment",
    readTime: "6 min read",
    title: "Lekki–Epe Corridor 2026: Where Long-Term Residential Demand Is Concentrating",
    excerpt:
      "Examining transport links, industrial expansion, and housing absorption across Lagos’s eastern growth axis.",
    author: "Chidi Nwankwo",
    date: "21 Oct 2026",
    image: "/images/insights/insight-wide-1.png",
    imageClass: "object-center",
    href: "/projects",
  },
  {
    id: "architectural-durability",
    category: "Dexta Updates",
    readTime: "5 min read",
    title: "Inside D’Lodge: Balancing Contemporary Facades With Coastal Climate Resilience",
    excerpt:
      "Material choices, drainage engineering, and facade detailing designed specifically for Lagos’s coastal environment.",
    author: "Dexta Engineering",
    date: "18 Oct 2026",
    image: "/images/insights/insight-wide-2.png",
    imageClass: "object-center",
    href: "/projects/d-lodge" as Route,
  },
];

export const ARCHIVE_INSIGHTS: EditorialArticle[] = [
  {
    id: "c-of-o-vs-governors-consent",
    category: "Legal & Titles",
    readTime: "7 min read",
    title: "Certificate of Occupancy vs. Governor’s Consent: A Clear Breakdown",
    excerpt:
      "Understanding Nigerian land title instruments so you can verify ownership documentation before committing capital.",
    author: "Folake Adeyemi",
    date: "14 Oct 2026",
    image: "/images/insights/insight-grid-1.png",
    imageClass: "object-center",
    href: "/book-inspection",
  },
  {
    id: "follow-the-roads-ogun",
    category: "Property Investment",
    readTime: "6 min read",
    title: "Follow the Roads: How Transport Links Influence Property Demand",
    excerpt:
      "Why arterial expressway upgrades remain the strongest predictor of capital appreciation across Lagos and Ogun.",
    author: "Tunde Bakare",
    date: "11 Oct 2026",
    image: "/images/insights/insight-grid-2.png",
    imageClass: "object-[50%_25%]",
    href: "/projects",
  },
  {
    id: "family-first-communities",
    category: "Real Estate",
    readTime: "5 min read",
    title: "What Families Look for When Choosing a Long-Term Residential Estate",
    excerpt:
      "Security, walkable green spaces, and reliable utilities consistently outrank short-term cosmetic finishes.",
    author: "Adaeze Okafor",
    date: "8 Oct 2026",
    image: "/images/insights/insight-grid-3.png",
    imageClass: "object-[50%_20%]",
    href: "/about",
  },
  {
    id: "kobape-growth-corridor",
    category: "Real Estate",
    readTime: "5 min read",
    title: "Why Kobape Road Is Emerging as Ogun State’s Next Residential Hub",
    excerpt:
      "Proximity to Abeokuta’s administrative center and the Lagos-Ibadan corridor is driving steady land absorption.",
    author: "Chidi Nwankwo",
    date: "4 Oct 2026",
    image: "/images/insights/insight-grid-4.png",
    imageClass: "object-center",
    href: "/projects/olumo-county" as Route,
  },
  {
    id: "site-inspection-checklist",
    category: "Legal & Titles",
    readTime: "6 min read",
    title: "What to Check During a Physical Property Site Inspection",
    excerpt:
      "From beacon coordinates and topography to drainage gradients, here is how to evaluate a site firsthand.",
    author: "Dexta Advisory",
    date: "29 Sep 2026",
    image: "/images/insights/insight-grid-5.png",
    imageClass: "object-center",
    href: "/book-inspection",
  },
  {
    id: "urban-density-planning",
    category: "Property Investment",
    readTime: "7 min read",
    title: "Urban Density and Mixed-Use Developments in Modern African Cities",
    excerpt:
      "Integrating residential comfort with neighborhood retail and workspace accessibility.",
    author: "Dexta Editorial Team",
    date: "22 Sep 2026",
    image: "/images/insights/insight-grid-6.png",
    imageClass: "object-center",
    href: "/projects",
  },
];
