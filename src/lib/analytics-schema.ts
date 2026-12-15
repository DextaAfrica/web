import { z } from "zod";

export const ANALYTICS_EVENTS = [
  "page_view",
  "cta_click",
  "property_card_click",
  "property_filter_change",
  "carousel_navigate",
  "faq_toggle",
  "testimonial_navigate",
  "story_modal_open",
  "inspection_form_submit",
  "contact_channel_click",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number];

export type AnalyticsPropertyValue = string | number | boolean;

export const analyticsEventSchema = z.object({
  event: z.enum(ANALYTICS_EVENTS),
  path: z.string().min(1).max(200),
  properties: z
    .record(z.string().max(64), z.union([z.string().max(240), z.number(), z.boolean()]))
    .optional(),
  timestamp: z.string().datetime().optional(),
});

export type AnalyticsEventPayload = z.infer<typeof analyticsEventSchema>;
