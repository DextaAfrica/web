import { z } from "zod";

export const inspectionSchema = z.object({
  project: z.string().trim().min(1, "Please select a development project."),
  preferredDate: z.string().trim().min(1, "Please choose a preferred date."),
  preferredTime: z.string().trim().min(1, "Please choose a preferred time slot."),
  attendees: z.string().trim().min(1, "Please select the number of people attending."),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(25),
  message: z.string().trim().max(1500).optional(),
  website: z.string().max(0).optional(),
});

export type InspectionInput = z.infer<typeof inspectionSchema>;
