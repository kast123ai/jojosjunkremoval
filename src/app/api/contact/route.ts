import { NextRequest, NextResponse } from "next/server";
import { insertLead } from "@/lib/db/leads";
import { notifyNewLead } from "@/lib/notifyLead";
import { clientKeyFromRequest, isRateLimited } from "@/lib/rateLimit";
import { ContactFormSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (isRateLimited(`contact:${clientKeyFromRequest(request)}`)) {
    return NextResponse.json(
      { message: "Too many requests. Please call or text us directly at 416-659-2400." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const parsed = ContactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "Please check the form and try again." },
      { status: 400 },
    );
  }

  const lead = await insertLead({
    type: "contact",
    firstName: parsed.data.firstName,
    lastName: parsed.data.lastName,
    phone: parsed.data.phone,
    email: parsed.data.email,
    notes: parsed.data.notes,
  });

  await notifyNewLead(lead);

  return NextResponse.json({ leadId: lead.id }, { status: 201 });
}
