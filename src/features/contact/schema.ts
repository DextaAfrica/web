import { z } from "zod";

export const CONTACT_TOPICS = [
  { value: "property-enquiry", label: "Property Enquiry" },
  { value: "inspection-request", label: "Schedule an Inspection" },
  { value: "investment-advisory", label: "Investment Advisory" },
  { value: "documentation", label: "Title & Documentation" },
  { value: "general", label: "General Question" },
] as const;

const VALID_TOPICS = new Set<string>(CONTACT_TOPICS.map((item) => item.value));

export const contactInquirySchema = z.object({
  topic: z
    .string()
    .trim()
    .refine((val) => VALID_TOPICS.has(val), { message: "Please select an inquiry topic." }),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(24)
    .regex(/^[+\d\s()-]+$/, "Phone number contains invalid characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please enter a short message (at least 10 characters).")
    .max(1200),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
