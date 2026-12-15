export const INSPECTION_PROJECTS = [
  { value: "d-lennox", label: "D’Lennox Residential — Lekki Peninsula II, Lagos" },
  { value: "d-lodge", label: "D’Lodge Apartment — Lekki Peninsula II, Ajah, Lagos" },
  { value: "origin-prime", label: "Origin Prime — Ketu-Epe Expressway, Lagos" },
  { value: "olumo-county", label: "Olumo County Estate — Kobape Road, Ogun" },
  { value: "kingsway-estate", label: "Kingsway Estate — Ala-Ijebu, Ogun State" },
  { value: "olumo-resort", label: "Olumo Resort & Estate — Kobape Road, Ogun" },
] as const;

export const INSPECTION_TIME_SLOTS = [
  { value: "09:00", label: "09:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "13:00", label: "01:00 PM" },
  { value: "15:00", label: "03:00 PM" },
  { value: "17:00", label: "05:00 PM" },
] as const;

export const INSPECTION_ATTENDEE_COUNTS = [
  { value: "1", label: "1 Person" },
  { value: "2", label: "2 People" },
  { value: "3", label: "3 People" },
  { value: "4", label: "4+ People" },
] as const;

export const INSPECTION_CONTACT = {
  phoneDisplay: "+2348160144427",
  phoneHref: "tel:+2348160144427",
  whatsappHref: "https://wa.me/2348160144427",
  email: "info@dextaafrica.com",
  emailHref: "mailto:info@dextaafrica.com",
} as const;

export const INSPECTION_STEPS = [
  {
    number: "01",
    title: "Explore the Property",
    description: "See the development and its surroundings firsthand.",
    icon: "building" as const,
  },
  {
    number: "02",
    title: "Understand Your Options",
    description: "Learn about available properties, sizes and pricing.",
    icon: "options" as const,
  },
  {
    number: "03",
    title: "Ask Questions",
    description: "Get clarity on documentation, payment plans and development.",
    icon: "questions" as const,
  },
  {
    number: "04",
    title: "Take the Next Step",
    description: "Understand what you need to do if you decide to proceed.",
    icon: "next-step" as const,
  },
] as const;
