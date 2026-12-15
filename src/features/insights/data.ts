import type { Route } from "next";

export type InsightCategory =
  "All" | "Real Estate" | "Property Investment" | "Dexta Updates" | "Legal & Titles";

export interface EditorialSection {
  heading?: string;
  paragraphs: string[];
}

export interface EditorialArticle {
  id: string;
  slug: string;
  category: Exclude<InsightCategory, "All">;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  heroImage?: string;
  imageClass?: string;
  href: Route;
  sections: EditorialSection[];
}

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  "All",
  "Real Estate",
  "Property Investment",
  "Dexta Updates",
  "Legal & Titles",
];

function buildDefaultSections(title: string, excerpt: string): EditorialSection[] {
  return [
    {
      paragraphs: [
        excerpt,
        `Across Lagos and Ogun State, buyers and institutional investors are prioritizing verified documentation, resilient infrastructure, and transparent development timelines over speculative promises.`,
      ],
    },
    {
      heading: "Evaluating Location & Infrastructure Fundamentals",
      paragraphs: [
        `When assessing opportunities like ${title}, arterial road connectivity, drainage engineering, and proximity to active commercial corridors remain the primary drivers of sustainable capital appreciation.`,
        "Physical site inspections allow prospective owners to verify access roads, surrounding neighborhood growth, and on-site civil works firsthand before committing capital.",
      ],
    },
    {
      heading: "Documentation & Long-Term Ownership Clarity",
      paragraphs: [
        "Every Dexta Africa development is structured around clear title verification—whether Certificate of Occupancy, Governor’s Consent, or Registered Survey—paired with milestone-based payment plans.",
        "Our advisory team walks buyers through survey plans, allocation letters, and payment schedules so every step from initial enquiry to handover is unambiguous.",
      ],
    },
  ];
}

export const LEAD_INSIGHT: EditorialArticle = {
  id: "buy-property-nigeria-guide",
  slug: "how-to-buy-property-in-nigeria",
  category: "Real Estate",
  readTime: "8 min read",
  title: "How to Buy Property in Nigeria: What Every First-Time Buyer Should Know",
  excerpt:
    "A practical guide to title verification, Governor’s Consent, payment structures, and avoiding common pitfalls when acquiring land or residential units.",
  author: "Adaeze Okafor",
  date: "3 Nov 2026",
  image: "/images/insights/insight-wide-1.png",
  heroImage: "/images/insights/article-hero.png",
  imageClass: "object-center",
  href: "/insights/how-to-buy-property-in-nigeria" as Route,
  sections: [
    {
      paragraphs: [
        "Buying your first home or investment plot in Nigeria is one of the most consequential financial decisions you will make. Beyond aesthetics and headline pricing, long-term peace of mind depends on due diligence, title clarity, and choosing a developer with a verifiable track record.",
        "Whether you are evaluating an off-plan apartment in Lekki Peninsula II or a serviced plot along the Ketu-Epe or Kobape corridors, following a disciplined verification process protects your capital from day one.",
      ],
    },
    {
      heading: "1. Verify Title Documentation Before Payment",
      paragraphs: [
        "Always confirm the root of title—such as a Certificate of Occupancy (C of O), Governor’s Consent, or Excision/Gazette—and verify survey coordinates at the relevant state land registry.",
        "Reputable developers provide transparent access to documentation copies during inspection so your legal counsel can conduct an independent search without friction.",
      ],
    },
    {
      heading: "2. Inspect the Physical Site and Infrastructure",
      paragraphs: [
        "Photographs never tell the full story of topography, drainage gradients, or neighborhood accessibility. Schedule a guided physical inspection to evaluate road networks, perimeter security, and ongoing civil works.",
      ],
    },
    {
      heading: "3. Understand Payment Plans and Statutory Fees",
      paragraphs: [
        "Clarify all-inclusive costs upfront: initial deposit, installment schedule, zero-interest windows, documentation fees, and expected handover timelines. Written clarity prevents surprises midway through construction.",
      ],
    },
  ],
};

export const SECONDARY_INSIGHTS: EditorialArticle[] = [
  {
    id: "stadium-corridor-growth",
    slug: "infrastructure-catalysts-property-values",
    category: "Property Investment",
    readTime: "5 min read",
    title: "Infrastructure Catalysts: How Major Civic Landmarks Lift Nearby Property Values",
    excerpt:
      "Tracking how arterial road upgrades and civic hubs reshape residential demand across Lagos and Ogun corridors.",
    author: "Tunde Bakare",
    date: "29 Oct 2026",
    image: "/images/insights/insight-featured-1.png",
    imageClass: "object-center",
    href: "/insights/infrastructure-catalysts-property-values" as Route,
    sections: buildDefaultSections(
      "Infrastructure Catalysts",
      "Tracking how arterial road upgrades and civic hubs reshape residential demand across Lagos and Ogun corridors.",
    ),
  },
  {
    id: "modern-community-planning",
    slug: "designing-for-modern-living",
    category: "Dexta Updates",
    readTime: "4 min read",
    title: "Designing for Modern Living: The Thinking Behind Our Residential Communities",
    excerpt:
      "How natural ventilation, spatial proportion, and durable materials shape developments built for long-term comfort.",
    author: "Dexta Editorial Team",
    date: "27 Oct 2026",
    image: "/images/insights/insight-featured-2.png",
    imageClass: "object-center",
    href: "/insights/designing-for-modern-living" as Route,
    sections: buildDefaultSections(
      "Designing for Modern Living",
      "How natural ventilation, spatial proportion, and durable materials shape developments built for long-term comfort.",
    ),
  },
];

export const WIDE_INSIGHTS: EditorialArticle[] = [
  {
    id: "lekki-epe-corridor-outlook",
    slug: "lekki-epe-corridor-2026-outlook",
    category: "Property Investment",
    readTime: "6 min read",
    title: "Lekki–Epe Corridor 2026: Where Long-Term Residential Demand Is Concentrating",
    excerpt:
      "Examining transport links, industrial expansion, and housing absorption across Lagos’s eastern growth axis.",
    author: "Chidi Nwankwo",
    date: "21 Oct 2026",
    image: "/images/insights/insight-wide-1.png",
    imageClass: "object-center",
    href: "/insights/lekki-epe-corridor-2026-outlook" as Route,
    sections: buildDefaultSections(
      "Lekki–Epe Corridor 2026",
      "Examining transport links, industrial expansion, and housing absorption across Lagos’s eastern growth axis.",
    ),
  },
  {
    id: "architectural-durability",
    slug: "inside-dlodge-coastal-resilience",
    category: "Dexta Updates",
    readTime: "5 min read",
    title: "Inside D’Lodge: Balancing Contemporary Facades With Coastal Climate Resilience",
    excerpt:
      "Material choices, drainage engineering, and facade detailing designed specifically for Lagos’s coastal environment.",
    author: "Dexta Engineering",
    date: "18 Oct 2026",
    image: "/images/insights/insight-wide-2.png",
    imageClass: "object-center",
    href: "/insights/inside-dlodge-coastal-resilience" as Route,
    sections: buildDefaultSections(
      "Inside D’Lodge",
      "Material choices, drainage engineering, and facade detailing designed specifically for Lagos’s coastal environment.",
    ),
  },
];

export const ARCHIVE_INSIGHTS: EditorialArticle[] = [
  {
    id: "c-of-o-vs-governors-consent",
    slug: "c-of-o-vs-governors-consent",
    category: "Legal & Titles",
    readTime: "7 min read",
    title: "Certificate of Occupancy vs. Governor’s Consent: A Clear Breakdown",
    excerpt:
      "Understanding Nigerian land title instruments so you can verify ownership documentation before committing capital.",
    author: "Folake Adeyemi",
    date: "14 Oct 2026",
    image: "/images/insights/insight-grid-1.png",
    imageClass: "object-center",
    href: "/insights/c-of-o-vs-governors-consent" as Route,
    sections: buildDefaultSections(
      "Certificate of Occupancy vs. Governor’s Consent",
      "Understanding Nigerian land title instruments so you can verify ownership documentation before committing capital.",
    ),
  },
  {
    id: "follow-the-roads-ogun",
    slug: "follow-the-roads-property-demand",
    category: "Property Investment",
    readTime: "6 min read",
    title: "Follow the Roads: How Transport Links Influence Property Demand",
    excerpt:
      "Why arterial expressway upgrades remain the strongest predictor of capital appreciation across Lagos and Ogun.",
    author: "Tunde Bakare",
    date: "11 Oct 2026",
    image: "/images/insights/insight-grid-2.png",
    imageClass: "object-[50%_25%]",
    href: "/insights/follow-the-roads-property-demand" as Route,
    sections: buildDefaultSections(
      "Follow the Roads",
      "Why arterial expressway upgrades remain the strongest predictor of capital appreciation across Lagos and Ogun.",
    ),
  },
  {
    id: "family-first-communities",
    slug: "what-families-look-for-in-residential-estates",
    category: "Real Estate",
    readTime: "5 min read",
    title: "What Families Look for When Choosing a Long-Term Residential Estate",
    excerpt:
      "Security, walkable green spaces, and reliable utilities consistently outrank short-term cosmetic finishes.",
    author: "Adaeze Okafor",
    date: "8 Oct 2026",
    image: "/images/insights/insight-grid-3.png",
    imageClass: "object-[50%_20%]",
    href: "/insights/what-families-look-for-in-residential-estates" as Route,
    sections: buildDefaultSections(
      "Family-First Residential Estates",
      "Security, walkable green spaces, and reliable utilities consistently outrank short-term cosmetic finishes.",
    ),
  },
  {
    id: "kobape-growth-corridor",
    slug: "kobape-road-ogun-residential-hub",
    category: "Real Estate",
    readTime: "5 min read",
    title: "Why Kobape Road Is Emerging as Ogun State’s Next Residential Hub",
    excerpt:
      "Proximity to Abeokuta’s administrative center and the Lagos-Ibadan corridor is driving steady land absorption.",
    author: "Chidi Nwankwo",
    date: "4 Oct 2026",
    image: "/images/insights/insight-grid-4.png",
    imageClass: "object-center",
    href: "/insights/kobape-road-ogun-residential-hub" as Route,
    sections: buildDefaultSections(
      "Kobape Road Growth Corridor",
      "Proximity to Abeokuta’s administrative center and the Lagos-Ibadan corridor is driving steady land absorption.",
    ),
  },
  {
    id: "site-inspection-checklist",
    slug: "physical-site-inspection-checklist",
    category: "Legal & Titles",
    readTime: "6 min read",
    title: "What to Check During a Physical Property Site Inspection",
    excerpt:
      "From beacon coordinates and topography to drainage gradients, here is how to evaluate a site firsthand.",
    author: "Dexta Advisory",
    date: "29 Sep 2026",
    image: "/images/insights/insight-grid-5.png",
    imageClass: "object-center",
    href: "/insights/physical-site-inspection-checklist" as Route,
    sections: buildDefaultSections(
      "Physical Site Inspection Checklist",
      "From beacon coordinates and topography to drainage gradients, here is how to evaluate a site firsthand.",
    ),
  },
  {
    id: "urban-density-planning",
    slug: "urban-density-mixed-use-developments",
    category: "Property Investment",
    readTime: "7 min read",
    title: "Urban Density and Mixed-Use Developments in Modern African Cities",
    excerpt:
      "Integrating residential comfort with neighborhood retail and workspace accessibility.",
    author: "Dexta Editorial Team",
    date: "22 Sep 2026",
    image: "/images/insights/insight-grid-6.png",
    imageClass: "object-center",
    href: "/insights/urban-density-mixed-use-developments" as Route,
    sections: buildDefaultSections(
      "Urban Density & Mixed-Use",
      "Integrating residential comfort with neighborhood retail and workspace accessibility.",
    ),
  },
];

export const ALL_INSIGHTS: EditorialArticle[] = [
  LEAD_INSIGHT,
  ...SECONDARY_INSIGHTS,
  ...WIDE_INSIGHTS,
  ...ARCHIVE_INSIGHTS,
];

export const INSIGHT_SLUGS = ALL_INSIGHTS.map((article) => article.slug);

export function getInsightBySlug(slug: string): EditorialArticle | undefined {
  return ALL_INSIGHTS.find((article) => article.slug === slug);
}

export function getRelatedInsights(slug: string, count = 3): EditorialArticle[] {
  return ARCHIVE_INSIGHTS.filter((article) => article.slug !== slug).slice(0, count);
}
