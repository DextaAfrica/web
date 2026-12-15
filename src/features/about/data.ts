export interface ApproachPillar {
  title: string;
  description: string;
  icon: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  category: "executive" | "board";
  image: string;
}

export interface TrackRecordMetric {
  value: string;
  label: string;
  surfaceClass: string;
}

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    title: "Strategic Locations",
    description:
      "We identify locations with strong fundamentals, accessibility and future potential.",
    icon: "/images/home/icon-site-service.svg",
  },
  {
    title: "Thoughtful Planning",
    description: "We create spaces designed around how people live, build and grow.",
    icon: "/images/home/icon-mixed-use.svg",
  },
  {
    title: "Quality Execution",
    description:
      "We focus on delivering developments with the infrastructure and standards our customers expect.",
    icon: "/images/inspection/icon-account-balance.svg",
  },
  {
    title: "Long-Term Value",
    description:
      "We develop with the future in mind, creating assets designed to hold value over time.",
    icon: "/images/home/icon-residential.svg",
  },
];

export const LEADERSHIP_MEMBERS: LeadershipMember[] = [
  {
    id: "olamide-ojo",
    name: "Olamide Ojo",
    role: "Chief Executive Officer",
    category: "executive",
    image: "/images/about/team-olamide.png",
  },
  {
    id: "olufemi-akinrefe",
    name: "Olufemi Akinrefe",
    role: "General Manager",
    category: "executive",
    image: "/images/about/team-olufemi.png",
  },
  {
    id: "dr-muibi-kehinde",
    name: "Dr. Muibi Kehinde",
    role: "Non-Executive Director",
    category: "board",
    image: "/images/about/team-kehinde.png",
  },
];

export const ABOUT_METRICS: TrackRecordMetric[] = [
  { value: "300+", label: "Customers Served", surfaceClass: "bg-[#121212]" },
  { value: "102+", label: "Units Delivered", surfaceClass: "bg-[#171717]" },
  { value: "10 Yrs", label: "Real Estate Experience", surfaceClass: "bg-[#1E1E1E]" },
];
