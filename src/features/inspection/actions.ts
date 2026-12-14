"use server";

import type { ActionResult } from "@/types";
import { INSPECTION_PROJECTS, INSPECTION_TIME_SLOTS } from "./config";
import { inspectionSchema } from "./schema";

export interface InspectionConfirmation {
  referenceId: string;
  projectLabel: string;
  preferredDate: string;
  preferredTimeLabel: string;
}

export async function submitInspectionAction(
  _prevState: ActionResult<InspectionConfirmation> | null,
  formData: FormData,
): Promise<ActionResult<InspectionConfirmation>> {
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
      data: {
        referenceId: "DX-IGNORED",
        projectLabel: raw.project,
        preferredDate: raw.preferredDate,
        preferredTimeLabel: raw.preferredTime,
      },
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

  const projectLabel =
    INSPECTION_PROJECTS.find((p) => p.value === parsed.data.project)?.label ?? parsed.data.project;
  const preferredTimeLabel =
    INSPECTION_TIME_SLOTS.find((t) => t.value === parsed.data.preferredTime)?.label ??
    parsed.data.preferredTime;

  return {
    ok: true,
    data: {
      referenceId: `DX-${Date.now().toString(36).toUpperCase()}`,
      projectLabel,
      preferredDate: parsed.data.preferredDate,
      preferredTimeLabel,
    },
  };
}
