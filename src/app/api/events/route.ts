import { NextResponse } from "next/server";
import { analyticsEventSchema } from "@/lib/analytics-schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = analyticsEventSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid telemetry event", details: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // Forward to downstream analytics sink when configured in production.
  const webhookUrl = process.env.ANALYTICS_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          receivedAt: new Date().toISOString(),
        }),
      });
    } catch {
      // Telemetry forwarding must never fail the user-facing request.
    }
  }

  return NextResponse.json({ accepted: true }, { status: 202 });
}
