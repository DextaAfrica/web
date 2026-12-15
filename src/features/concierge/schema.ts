import { z } from "zod";

export const conciergeMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  text: z.string().min(1).max(1200),
});

export const conciergeRequestSchema = z.object({
  message: z.string().trim().min(1, "Please enter a message.").max(600),
  pagePath: z.string().max(200).optional(),
  history: z.array(conciergeMessageSchema).max(12).optional(),
});

export type ConciergeRequest = z.infer<typeof conciergeRequestSchema>;

export interface ConciergeResponse {
  reply: string;
  suggestions: string[];
  action?: {
    label: string;
    href: string;
    external?: boolean;
  };
}
