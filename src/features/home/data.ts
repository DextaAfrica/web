import type { Route } from "next";

export interface HeroMetric {
  value: string;
  label: string;
  surfaceClass: string;
}

export interface PropertyListing {
  id: string;
  category: string;
  name: string;
  location: string;
  price: string;
  image: string;
  imageClass?: string;
  href: Route;
}

export interface ExpertiseItem {
  title: string;
  description: string;
  icon: string;
  href: Route;
}

export interface TestimonialItem {
  id: string;
  leadQuote: string;
  mutedQuote: string;
  author: string;
  role: string;
  portrait: string;
}

export interface PressOutlet {
  name: string;
  logo: string;
  width: number;
  height: number;
  isRaster?: boolean;
}

export interface InsightArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  imageClass?: string;
  href: Route;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const HERO_METRICS: HeroMetric[] = [
  { value: "300+", label: "Customers served", surfaceClass: "bg-[#171717]" },
  { value: "50+", label: "Units delivered", surfaceClass: "bg-[#1E1E1E]" },
  { value: "5 Yrs", label: "Real estate experience", surfaceClass: "bg-[#252525]" },
];

export const FEATURED_PROPERTIES: PropertyListing[] = [
  {
    id: "d-lennox",
    category: "Residential Apartment",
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
    name: "D’Lodge Apartment",
    location: "Lekki Peninsula II, Lagos",
    price: "₦20M",
    image: "/images/home/property-lodge.png",
    imageClass: "object-[50%_62%]",
    href: "/projects/d-lodge" as Route,
  },
  {
    id: "d-court",
    category: "Mixed-Use Development",
    name: "Dexta Court",
    location: "Ketu-Epe Expressway, Lagos",
    price: "₦35M",
    image: "/images/home/property-lennox.png",
    imageClass: "object-center",
    href: "/projects/origin-prime" as Route,
  },
  {
    id: "d-gardens",
    category: "Site & Service",
    name: "Dexta Gardens",
    location: "Kobape Road, Ogun State",
    price: "₦12M",
    image: "/images/home/property-lodge.png",
    imageClass: "object-[50%_62%]",
    href: "/projects/olumo-county" as Route,
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    title: "Residential Development",
    description: "We create thoughtfully designed homes for modern living.",
    icon: "/images/home/icon-hospitality.svg",
    href: "/projects?category=apartments" as Route,
  },
  {
    title: "Hospitality Development",
    description: "We develop exceptional spaces for memorable guest experiences.",
    icon: "/images/home/icon-residential.svg",
    href: "/projects?category=land-resort" as Route,
  },
  {
    title: "Site & Service",
    description: "We provide serviced plots for seamless property development.",
    icon: "/images/home/icon-site-service.svg",
    href: "/projects?category=estates" as Route,
  },
  {
    title: "Mixed-Use Development",
    description: "We create integrated spaces to live, work and thrive.",
    icon: "/images/home/icon-mixed-use.svg",
    href: "/projects",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "olamide-ojo",
    leadQuote:
      "“Dexta Africa is a Nigerian real estate development and investment company creating quality residential",
    mutedQuote:
      "communities and property opportunities that help individuals, families and investors move forward.”",
    author: "Olamide Ojo",
    role: "Founder, Dexta",
    portrait: "/images/home/testimonial-portrait.png",
  },
  {
    id: "adaeze-nwosu",
    leadQuote:
      "“From our very first site inspection in Lekki Peninsula II to documentation handover,",
    mutedQuote:
      "the transparency and engineering quality gave our family complete confidence to invest.”",
    author: "Adaeze Nwosu",
    role: "Homeowner, D’Lennox Residential",
    portrait: "/images/home/testimonial-portrait.png",
  },
];

export const PRESS_OUTLETS: PressOutlet[] = [
  { name: "Medium", logo: "/images/home/press-medium.svg", width: 104, height: 16 },
  { name: "Yahoo!", logo: "/images/home/press-yahoo.svg", width: 87, height: 24 },
  { name: "The Guardian", logo: "/images/home/press-guardian.svg", width: 70, height: 23 },
  {
    name: "BusinessDay",
    logo: "/images/home/press-businessday.png",
    width: 98,
    height: 20,
    isRaster: true,
  },
  { name: "Punch", logo: "/images/home/press-punch.svg", width: 80, height: 29 },
  { name: "Reuters", logo: "/images/home/press-reuters.svg", width: 103, height: 26 },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: "buy-property-nigeria",
    category: "Real Estate",
    readTime: "8 min read",
    title: "How to Buy Property in Nigeria: What Every First-Time Buyer Should Know",
    excerpt:
      "A practical guide to title verification, Governor’s Consent, payment structures, and avoiding common pitfalls when acquiring land or residential units.",
    author: "Adaeze Okafor",
    date: "3 Nov 2026",
    image: "/images/home/insight-1.png",
    imageClass: "object-center",
    href: "/insights/how-to-buy-property-in-nigeria" as Route,
  },
  {
    id: "designing-modern-living",
    category: "Dexta Updates",
    readTime: "4 min read",
    title: "Designing for Modern Living: The Thinking Behind Our Homes",
    excerpt:
      "How natural ventilation, spatial proportion, and durable material selection shape residential developments built for long-term comfort.",
    author: "Dexta Editorial Team",
    date: "27 Oct 2026",
    image: "/images/home/insight-2.png",
    imageClass: "object-center",
    href: "/insights/designing-for-modern-living" as Route,
  },
  {
    id: "follow-the-roads",
    category: "Property Investment",
    readTime: "6 min read",
    title: "Follow the Roads: How Transport Links Influence Property Demand",
    excerpt:
      "Why arterial road upgrades, expressway corridors, and commute connectivity remain the strongest predictors of capital appreciation across Lagos and Ogun.",
    author: "Tunde Bakare",
    date: "16 Oct 2026",
    image: "/images/home/insight-3.png",
    imageClass: "object-[50%_25%]",
    href: "/insights/follow-the-roads-property-demand" as Route,
  },
];

export const HOME_FAQS: FaqEntry[] = [
  {
    id: "what-does-dexta-do",
    question: "What does Dexta Africa do?",
    answer:
      "Dexta is a Nigerian real estate development and investment company. We create quality residential communities and property opportunities for individuals, families and investors.",
  },
  {
    id: "types-of-development",
    question: "What types of development does Dexta work on?",
    answer:
      "We work across four areas: residential development, hospitality development, site and service (serviced plots), and mixed-use development.",
  },
  {
    id: "locations",
    question: "Where are Dexta’s developments located?",
    answer:
      "Our current projects are in Lagos — Lekki Peninsula II and along the Ketu-Epe Expressway — and in Ogun State, on Kobape Road (Obafemi/Owode LGA) and in Ala-Ijebu.",
  },
  {
    id: "see-property",
    question: "Can I see a property before I buy?",
    answer:
      "Yes. Book an inspection, choose the development you’d like to explore, and our team will contact you to confirm your inspection date and time.",
  },
  {
    id: "get-in-touch",
    question: "How can I get in touch with Dexta?",
    answer:
      "Call or WhatsApp +2348160144427, or email info@dextaafrica.com. You can also send an enquiry through our Book an Inspection page.",
  },
];
