import { NextResponse } from "next/server";
import { generateConciergeReply } from "@/features/concierge/engine";
import { conciergeRequestSchema } from "@/features/concierge/schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = conciergeRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid concierge request", details: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const response = generateConciergeReply(parsed.data.message, parsed.data.pagePath);
  return NextResponse.json(response, { status: 200 });
}
