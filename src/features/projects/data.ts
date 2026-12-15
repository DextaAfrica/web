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
    href: "/book-inspection",
  },
  {
    id: "d-lodge",
    category: "Residential Apartment",
    group: "apartments",
    name: "D’Lodge Apartment",
    location: "Lekki Peninsula II, Lagos",
    price: "₦20M",
    image: "/images/home/property-lodge.png",
    imageClass: "object-[50%_62%]",
    href: "/book-inspection",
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
    href: "/book-inspection",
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
    href: "/book-inspection",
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
    href: "/book-inspection",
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
    href: "/book-inspection",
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
