import twilio from "twilio";
import type { LeadRecord } from "@/lib/db/leads";

export function isSmsConfigured(): boolean {
  return Boolean(
    process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM_NUMBER,
  );
}

function itemsSummary(lead: LeadRecord): string {
  if (!lead.items || lead.items.length === 0) return lead.itemNotes || "(no items listed)";
  return lead.items.map((i) => `${i.name} x${i.quantity}`).join(", ");
}

export type SendResult = { status: "sent" | "skipped" | "failed"; error?: string };

export async function sendLeadSms(lead: LeadRecord, photoUrl?: string): Promise<SendResult> {
  if (!isSmsConfigured()) {
    console.warn(
      "[sms] TWILIO_ACCOUNT_SID/TWILIO_AUTH_TOKEN/TWILIO_FROM_NUMBER not set — skipping lead SMS notification (optional; email still sends independently).",
    );
    return { status: "skipped", error: "Twilio not configured" };
  }

  const to = process.env.LEAD_NOTIFY_PHONE;
  if (!to) {
    console.warn("[sms] LEAD_NOTIFY_PHONE not set — skipping lead SMS notification.");
    return { status: "skipped", error: "LEAD_NOTIFY_PHONE not set" };
  }

  const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

  const bodyLines = [
    "NEW JOJO'S LEAD",
    `Name: ${lead.firstName} ${lead.lastName}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email}`,
    lead.service ? `Service: ${lead.service}` : "",
    `Items: ${itemsSummary(lead)}`,
    lead.estimatedLoad ? `Est. Load: ${lead.estimatedLoad}` : "",
    lead.estimatedPrice ? `Starting Est.: $${lead.estimatedPrice}` : "",
    lead.address ? `Address: ${lead.address}` : "",
    lead.preferredDate ? `Date: ${lead.preferredDate}` : "",
    lead.preferredTime ? `Time: ${lead.preferredTime}` : "",
    lead.notes ? `Notes: ${lead.notes}` : "",
    photoUrl ? `Photos (${lead.photoPaths?.length ?? 0}): ${photoUrl}` : "",
    `Call: ${lead.phone}`,
  ].filter(Boolean);

  try {
    await client.messages.create({
      to,
      from: process.env.TWILIO_FROM_NUMBER,
      body: bodyLines.join("\n"),
    });
    return { status: "sent" };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[sms] Failed to send lead notification for lead ${lead.id}:`, message);
    return { status: "failed", error: message };
  }
}
