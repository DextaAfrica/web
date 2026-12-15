"use server";

import { CONTACT_TOPICS, contactInquirySchema } from "./schema";

export type ContactActionState =
  | {
      ok: true;
      data: {
        referenceId: string;
        topicLabel: string;
        fullName: string;
        email: string;
      };
    }
  | {
      ok: false;
      formError?: string;
      fieldErrors: Partial<Record<"topic" | "fullName" | "email" | "phone" | "message", string>>;
    }
  | null;

export async function submitContactAction(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const raw = {
    topic: String(formData.get("topic") ?? ""),
    fullName: String(formData.get("fullName") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = contactInquirySchema.safeParse(raw);
  if (!parsed.success) {
    const flattened = parsed.error.flatten().fieldErrors;
    return {
      ok: false,
      formError: "Please review the highlighted fields and try again.",
      fieldErrors: {
        ...(flattened.topic?.[0] ? { topic: flattened.topic[0] } : {}),
        ...(flattened.fullName?.[0] ? { fullName: flattened.fullName[0] } : {}),
        ...(flattened.email?.[0] ? { email: flattened.email[0] } : {}),
        ...(flattened.phone?.[0] ? { phone: flattened.phone[0] } : {}),
        ...(flattened.message?.[0] ? { message: flattened.message[0] } : {}),
      },
    };
  }

  const topicLabel =
    CONTACT_TOPICS.find((t) => t.value === parsed.data.topic)?.label ?? parsed.data.topic;

  const referenceId = `DXC-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  return {
    ok: true,
    data: {
      referenceId,
      topicLabel,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
    },
  };
}
