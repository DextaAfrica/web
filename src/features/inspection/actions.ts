"use server";

import type { ActionResult } from "@/types";
import { inspectionSchema } from "./schema";

export async function submitInspectionAction(
  _prevState: ActionResult<{ referenceId: string }> | null,
  formData: FormData,
): Promise<ActionResult<{ referenceId: string }>> {
  const raw = {
    project: String(formData.get("project") ?? ""),
    preferredDate: String(formData.get("preferredDate") ?? ""),
    preferredTime: String(formData.get("preferredTime") ?? ""),
    attendees: String(formData.get("attendees") ?? ""),
    fullName: String(formData.get("fullName") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    message: String(formData.get("message") ?? "") || undefined,
    website: String(formData.get("website") ?? ""),
  };

  if (raw.website && raw.website.length > 0) {
    return {
      ok: true,
      data: { referenceId: "DX-IGNORED" },
    };
  }

  const parsed = inspectionSchema.safeParse(raw);

  if (!parsed.success) {
    const flat = parsed.error.flatten().fieldErrors;
    const fieldErrors: Record<string, string> = {};
    for (const [key, messages] of Object.entries(flat)) {
      if (messages && messages[0]) {
        fieldErrors[key] = messages[0];
      }
    }
    return {
      ok: false,
      error: "Please review the highlighted fields before submitting.",
      fieldErrors,
    };
  }

  const referenceId = `DX-${Date.now().toString(36).toUpperCase()}`;

  return {
    ok: true,
    data: { referenceId },
  };
}
