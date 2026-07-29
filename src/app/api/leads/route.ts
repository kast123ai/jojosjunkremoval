import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { insertLead } from "@/lib/db/leads";
import { notifyNewLead } from "@/lib/notifyLead";
import { savePhotos } from "@/lib/uploads";
import { clientKeyFromRequest, isRateLimited } from "@/lib/rateLimit";
import { LeadFormSchema, QuoteItemSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (isRateLimited(`leads:${clientKeyFromRequest(request)}`)) {
    return NextResponse.json(
      { message: "Too many requests. Please call or text us directly at 416-659-2400." },
      { status: 429 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ message: "Invalid form submission." }, { status: 400 });
  }

  const raw = {
    firstName: String(formData.get("firstName") ?? ""),
    lastName: String(formData.get("lastName") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    email: String(formData.get("email") ?? ""),
    address: String(formData.get("address") ?? ""),
    service: String(formData.get("service") ?? ""),
    itemNotes: String(formData.get("itemNotes") ?? ""),
    estimatedLoad: String(formData.get("estimatedLoad") ?? ""),
    preferredDate: String(formData.get("preferredDate") ?? ""),
    preferredTime: String(formData.get("preferredTime") ?? ""),
    urgency: String(formData.get("urgency") ?? ""),
    notes: String(formData.get("notes") ?? ""),
  };

  const parsed = LeadFormSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "Please check the form and try again." },
      { status: 400 },
    );
  }

  let items: { name: string; quantity: number }[] = [];
  try {
    const rawItems = JSON.parse(String(formData.get("items") ?? "[]"));
    if (Array.isArray(rawItems)) {
      items = rawItems
        .map((i) => QuoteItemSchema.safeParse(i))
        .filter((r) => r.success)
        .map((r) => (r as { success: true; data: { name: string; quantity: number } }).data);
    }
  } catch {
    items = [];
  }

  const estimatedPriceRaw = formData.get("estimatedPrice");
  const estimatedPrice = estimatedPriceRaw ? Number(estimatedPriceRaw) : undefined;

  const leadId = randomUUID();
  const photoFiles = formData.getAll("photos").filter((f): f is File => f instanceof File);
  const photoPaths = await savePhotos(leadId, photoFiles);

  const lead = await insertLead(
    {
      type: "quote",
      ...parsed.data,
      items,
      estimatedPrice: Number.isFinite(estimatedPrice) ? estimatedPrice : undefined,
      photoPaths,
    },
    leadId,
  );

  await notifyNewLead(lead);

  return NextResponse.json({ leadId: lead.id }, { status: 201 });
}
