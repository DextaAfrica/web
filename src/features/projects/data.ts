import type { Route } from "next";

export type ProjectCategoryGroup = "all" | "apartments" | "estates" | "land-resort";

export interface ProjectListing {
  id: string;
  category: string;
  group: Exclude<ProjectCategoryGroup, "all">;
  name: string;
  location: string;
  price: string;
  image: string;
  imageClass?: string;
  href: Route;
}

export interface ConfidencePillar {
  title: string;
  description: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectPricingTier {
  price: string;
  unitType: string;
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface ProjectDetail {
  slug: string;
  category: string;
  name: string;
  location: string;
  tagline: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  gallery: { src: string; alt: string; imageClass?: string }[];
  specs: ProjectSpec[];
  features: string[];
  pricingTiers: ProjectPricingTier[];
  pricingImage: string;
  highlights: ProjectHighlight[];
}

export const PROJECT_LISTINGS: ProjectListing[] = [
  {
    id: "d-lennox",
    category: "Residential Apartment",
    group: "apartments",
    name: "D’Lennox Residential",
    location: "Lekki Peninsula II, Lagos",
    price: "₦20M",
    image: "/images/home/property-lennox.png",
    imageClass: "object-center",
    href: "/projects/d-lennox" as Route,
  },
  {
    id: "d-lodge",
    category: "Residential Apartment",
    group: "apartments",
    name: "D’Lodge Apartment",
    location: "Lekki Peninsula II, Ajah, Lagos",
    price: "₦20M",
    image: "/images/projects/dlodge-exterior.png",
    imageClass: "object-[50%_62%]",
    href: "/projects/d-lodge" as Route,
  },
  {
    id: "origin-prime",
    category: "Residential Apartment",
    group: "apartments",
    name: "Origin Prime",
    location: "Ketu-Epe Expressway, Lagos",
    price: "₦20M",
    image: "/images/home/property-lennox.png",
    imageClass: "object-center",
    href: "/projects/origin-prime" as Route,
  },
  {
    id: "olumo-county",
    category: "Residential Estate",
    group: "estates",
    name: "Olumo County Estate",
    location: "Kobape Road, Obafemi/Owode LGA, Ogun",
    price: "₦20M",
    image: "/images/home/property-lennox.png",
    imageClass: "object-center",
    href: "/projects/olumo-county" as Route,
  },
  {
    id: "kingsway-estate",
    category: "Residential Land Estate",
    group: "land-resort",
    name: "Kingsway Estate",
    location: "Ala-Ijebu, Ogun State",
    price: "₦20M",
    image: "/images/home/property-lennox.png",
    imageClass: "object-center",
    href: "/projects/kingsway-estate" as Route,
  },
  {
    id: "olumo-resort",
    category: "Residential / Resort-Inspired",
    group: "land-resort",
    name: "Olumo Resort & Estate",
    location: "Kobape Road, Obafemi/Owode LGA, Ogun",
    price: "₦20M",
    image: "/images/home/property-lennox.png",
    imageClass: "object-center",
    href: "/projects/olumo-resort" as Route,
  },
];

export const CONFIDENCE_PILLARS: ConfidencePillar[] = [
  {
    title: "Opportunities in Places With Potential",
    description: "We focus on locations with strong residential and development potential.",
  },
  {
    title: "Built With Long-Term Value in Mind",
    description:
      "We create residential communities and property opportunities designed around lasting utility and appreciation.",
  },
  {
    title: "Know What You're Buying",
    description:
      "We make important information about pricing, payment plans, and documentation transparent from day one.",
  },
  {
    title: "Guidance From Enquiry to Ownership",
    description:
      "Our team helps customers understand their options and take the next step with clarity.",
  },
];

const DEFAULT_HIGHLIGHTS: ProjectHighlight[] = [
  {
    title: "Strategic Location",
    description:
      "Positioned in a high-growth corridor with direct access to key commercial and residential hubs.",
  },
  {
    title: "Planned Development",
    description:
      "A residential community engineered around the everyday needs of modern homeowners and investors.",
  },
  {
    title: "Infrastructure",
    description:
      "Essential civil infrastructure, drainage, and utilities are actively planned and delivered on site.",
  },
  {
    title: "Long-Term Potential",
    description:
      "A property opportunity structured for lasting equity growth, rental yield, and multi-generational value.",
  },
];

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  "d-lodge": {
    slug: "d-lodge",
    category: "Residential Apartment",
    name: "D’Lodge Apartment",
    location: "Lekki Peninsula II, Ajah, Lagos",
    tagline:
      "A thoughtfully planned residential development designed for contemporary living and long-term capital appreciation.",
    overviewTitle: "A Place to Build Your Future.",
    overviewParagraphs: [
      "D’Lodge Apartment is an upscale residential development designed for individuals and investors seeking contemporary living in one of Lagos’s high-value residential locations.",
      "The development combines modern apartment living with lifestyle amenities, security, convenience, and investment potential.",
    ],
    gallery: [
      {
        src: "/images/projects/dlodge-exterior.png",
        alt: "D’Lodge Apartment architectural facade",
        imageClass: "object-[50%_58%]",
      },
      {
        src: "/images/projects/dlodge-living.png",
        alt: "D’Lodge Apartment contemporary living room",
        imageClass: "object-center",
      },
      {
        src: "/images/projects/dlodge-dining.png",
        alt: "D’Lodge Apartment dining and kitchen interior",
        imageClass: "object-center",
      },
    ],
    specs: [
      { label: "Total Units", value: "14+" },
      { label: "Configuration", value: "1 & 2 Bedroom" },
      { label: "Location", value: "Lekki Peninsula II, Ajah" },
      { label: "Development Stage", value: "Early Development" },
      { label: "Availability", value: "Units Available" },
      { label: "Documentation", value: "C of O" },
      { label: "Units Remaining", value: "11 Units" },
      { label: "Payment Plan", value: "6 Months (0% Interest)" },
    ],
    features: [
      "Smart-home automation",
      "Surveillance & security systems",
      "Gym house",
      "Ample parking",
      "Contemporary architectural design",
      "Secure residential environment",
      "Premium common areas",
    ],
    pricingTiers: [
      { price: "₦85,000,000", unitType: "1 Bedroom Apartment" },
      { price: "₦105,000,000", unitType: "2 Bedroom Apartment" },
    ],
    pricingImage: "/images/projects/dlodge-living.png",
    highlights: DEFAULT_HIGHLIGHTS,
  },
  "d-lennox": {
    slug: "d-lennox",
    category: "Residential Apartment",
    name: "D’Lennox Residential",
    location: "Lekki Peninsula II, Lagos",
    tagline:
      "Modern residential apartments crafted with clean architectural lines, verified title documentation, and strong rental demand.",
    overviewTitle: "Designed for Modern Urban Living.",
    overviewParagraphs: [
      "D’Lennox Residential delivers thoughtfully proportioned apartments in Lekki Peninsula II, built for professionals, families, and discerning real estate investors.",
      "Every detail — from structural engineering to finishing — prioritizes durability, natural light, and long-term asset resilience.",
    ],
    gallery: [
      {
        src: "/images/home/property-lennox.png",
        alt: "D’Lennox Residential exterior facade",
        imageClass: "object-center",
      },
      {
        src: "/images/projects/dlodge-living.png",
        alt: "D’Lennox Residential interior living space",
        imageClass: "object-center",
      },
      {
        src: "/images/projects/dlodge-dining.png",
        alt: "D’Lennox Residential dining area",
        imageClass: "object-center",
      },
    ],
    specs: [
      { label: "Total Units", value: "18+" },
      { label: "Configuration", value: "1 & 2 Bedroom" },
      { label: "Location", value: "Lekki Peninsula II, Lagos" },
      { label: "Development Stage", value: "Active Construction" },
      { label: "Availability", value: "Units Available" },
      { label: "Documentation", value: "Governor’s Consent" },
      { label: "Starting Deposit", value: "₦20M" },
      { label: "Payment Plan", value: "Flexible Milestone Plan" },
    ],
    features: [
      "24/7 perimeter security",
      "Dedicated parking bays",
      "Modern kitchen cabinetry",
      "Treated water supply",
      "Contemporary architectural design",
      "Paved internal access",
    ],
    pricingTiers: [
      { price: "₦20,000,000", unitType: "Initial Entry Deposit" },
      { price: "₦90,000,000", unitType: "2 Bedroom Apartment" },
    ],
    pricingImage: "/images/projects/dlodge-living.png",
    highlights: DEFAULT_HIGHLIGHTS,
  },
  "origin-prime": {
    slug: "origin-prime",
    category: "Residential Apartment",
    name: "Origin Prime",
    location: "Ketu-Epe Expressway, Lagos",
    tagline:
      "Positioned along Lagos’s fastest-growing infrastructure corridor for smart residential ownership and capital appreciation.",
    overviewTitle: "Positioned Along Growth.",
    overviewParagraphs: [
      "Origin Prime sits directly along the Ketu-Epe Expressway corridor, giving residents and investors early access to one of Lagos’s most active expansion zones.",
      "Planned with modern infrastructure and clear title documentation, it offers a straightforward pathway from enquiry to ownership.",
    ],
    gallery: [
      {
        src: "/images/home/property-lennox.png",
        alt: "Origin Prime development exterior",
        imageClass: "object-center",
      },
      {
        src: "/images/projects/dlodge-living.png",
        alt: "Origin Prime interior concept",
        imageClass: "object-center",
      },
      {
        src: "/images/projects/dlodge-dining.png",
        alt: "Origin Prime dining concept",
        imageClass: "object-center",
      },
    ],
    specs: [
      { label: "Development Type", value: "Residential Apartment" },
      { label: "Corridor", value: "Ketu-Epe Expressway" },
      { label: "Location", value: "Lagos State" },
      { label: "Development Stage", value: "Pre-Launch / Early" },
      { label: "Availability", value: "Units Available" },
      { label: "Documentation", value: "Verified Title" },
      { label: "Starting Price", value: "₦20M" },
      { label: "Payment Plan", value: "Structured Installments" },
    ],
    features: [
      "Expressway accessibility",
      "Gated perimeter & security",
      "Planned road & drainage network",
      "Contemporary architectural design",
      "High rental growth corridor",
    ],
    pricingTiers: [{ price: "₦20,000,000", unitType: "Starting Entry Allocation" }],
    pricingImage: "/images/projects/dlodge-living.png",
    highlights: DEFAULT_HIGHLIGHTS,
  },
  "olumo-county": {
    slug: "olumo-county",
    category: "Residential Estate",
    name: "Olumo County Estate",
    location: "Kobape Road, Obafemi/Owode LGA, Ogun",
    tagline:
      "A well-planned residential estate offering serviced plots and serene community living in Ogun State’s emerging belt.",
    overviewTitle: "More Than Land. A Place to Build.",
    overviewParagraphs: [
      "Olumo County Estate is positioned along Kobape Road in Obafemi/Owode LGA, Ogun State, connecting residents seamlessly to Abeokuta and the Lagos-Ibadan corridor.",
      "With ongoing site infrastructure and clear documentation, buyers can acquire land with confidence and build on their timeline.",
    ],
    gallery: [
      {
        src: "/images/home/property-lennox.png",
        alt: "Olumo County Estate masterplan view",
        imageClass: "object-center",
      },
      {
        src: "/images/projects/confidence-home.png",
        alt: "Olumo County Estate residential architecture",
        imageClass: "object-center",
      },
      {
        src: "/images/projects/dlodge-exterior.png",
        alt: "Olumo County Estate community streetscape",
        imageClass: "object-[50%_58%]",
      },
    ],
    specs: [
      { label: "Category", value: "Residential Estate" },
      { label: "Location", value: "Kobape Road, Ogun" },
      { label: "Development Stage", value: "Infrastructure Ongoing" },
      { label: "Availability", value: "Plots Available" },
      { label: "Documentation", value: "Verified Survey & Title" },
      { label: "Starting Price", value: "₦20M" },
    ],
    features: [
      "Perimeter fencing & gatehouse",
      "Graded & paved road network",
      "Drainage & utility planning",
      "Quiet family-oriented layout",
      "Clear title documentation",
    ],
    pricingTiers: [{ price: "₦20,000,000", unitType: "Serviced Residential Plot" }],
    pricingImage: "/images/projects/confidence-home.png",
    highlights: DEFAULT_HIGHLIGHTS,
  },
  "kingsway-estate": {
    slug: "kingsway-estate",
    category: "Residential Land Estate",
    name: "Kingsway Estate",
    location: "Ala-Ijebu, Ogun State",
    tagline:
      "Accessible residential land ownership designed for buyers seeking verified documentation and long-term appreciation.",
    overviewTitle: "Own Land With Clarity.",
    overviewParagraphs: [
      "Kingsway Estate in Ala-Ijebu, Ogun State offers residential land plots in a calm, rapidly developing corridor.",
      "Structured for both immediate builders and land-banking investors, every allocation comes with transparent documentation and guided inspection.",
    ],
    gallery: [
      {
        src: "/images/home/property-lennox.png",
        alt: "Kingsway Estate development view",
        imageClass: "object-center",
      },
      {
        src: "/images/projects/confidence-home.png",
        alt: "Kingsway Estate home concept",
        imageClass: "object-center",
      },
      {
        src: "/images/projects/dlodge-exterior.png",
        alt: "Kingsway Estate residential vision",
        imageClass: "object-[50%_58%]",
      },
    ],
    specs: [
      { label: "Category", value: "Residential Land Estate" },
      { label: "Location", value: "Ala-Ijebu, Ogun State" },
      { label: "Development Stage", value: "Site Clearing & Layout" },
      { label: "Availability", value: "Plots Available" },
      { label: "Documentation", value: "Registered Survey" },
      { label: "Starting Price", value: "₦20M" },
    ],
    features: [
      "Accessible road connectivity",
      "Perimeter demarcation",
      "Clear survey & allocation",
      "Flexible payment structure",
    ],
    pricingTiers: [{ price: "₦20,000,000", unitType: "Residential Land Plot" }],
    pricingImage: "/images/projects/confidence-home.png",
    highlights: DEFAULT_HIGHLIGHTS,
  },
  "olumo-resort": {
    slug: "olumo-resort",
    category: "Residential / Resort-Inspired",
    name: "Olumo Resort & Estate",
    location: "Kobape Road, Obafemi/Owode LGA, Ogun",
    tagline:
      "Resort-inspired residential living blending hospitality serenity with secure land and home ownership.",
    overviewTitle: "Where Leisure Meets Living.",
    overviewParagraphs: [
      "Olumo Resort & Estate combines tranquil, hospitality-inspired surroundings with the fundamentals of a well-planned residential community.",
      "Designed for weekend retreats, family residences, and short-stay investment yield along the Kobape corridor.",
    ],
    gallery: [
      {
        src: "/images/home/property-lennox.png",
        alt: "Olumo Resort & Estate exterior",
        imageClass: "object-center",
      },
      {
        src: "/images/projects/dlodge-living.png",
        alt: "Olumo Resort & Estate lounge interior",
        imageClass: "object-center",
      },
      {
        src: "/images/projects/dlodge-dining.png",
        alt: "Olumo Resort & Estate dining interior",
        imageClass: "object-center",
      },
    ],
    specs: [
      { label: "Category", value: "Resort-Inspired Estate" },
      { label: "Location", value: "Kobape Road, Ogun" },
      { label: "Development Stage", value: "Early Development" },
      { label: "Availability", value: "Units & Plots Available" },
      { label: "Documentation", value: "Verified Title" },
      { label: "Starting Price", value: "₦20M" },
    ],
    features: [
      "Resort-inspired green zones",
      "Hospitality & leisure amenities",
      "Gated security & access control",
      "Short-let & residential flexibility",
    ],
    pricingTiers: [{ price: "₦20,000,000", unitType: "Starting Allocation" }],
    pricingImage: "/images/projects/dlodge-living.png",
    highlights: DEFAULT_HIGHLIGHTS,
  },
};

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return PROJECT_DETAILS[slug];
}

export const PROJECT_SLUGS = Object.keys(PROJECT_DETAILS);
