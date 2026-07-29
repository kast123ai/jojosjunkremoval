import type { LeadRecord } from "@/lib/db/leads";
import { getTransporter, isEmailConfigured, notifyToAddress } from "./transporter";

export { isEmailConfigured };

function itemsSummary(lead: LeadRecord): string {
  if (!lead.items || lead.items.length === 0) return lead.itemNotes || "(no items listed)";
  return lead.items.map((i) => `${i.name} x${i.quantity}`).join(", ");
}

function buildEmailBody(lead: LeadRecord, photoUrl?: string) {
  const lines = [
    `NEW JOJO'S LEAD (${lead.type === "quote" ? "Quote Request" : "Contact Form"})`,
    "",
    `Customer: ${lead.firstName} ${lead.lastName}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email}`,
    lead.address ? `Address: ${lead.address}` : "",
    lead.service ? `Service: ${lead.service}` : "",
    `Items: ${itemsSummary(lead)}`,
    lead.estimatedLoad ? `Estimated Load: ${lead.estimatedLoad}` : "",
    lead.estimatedPrice ? `Estimated Starting Price: $${lead.estimatedPrice}` : "",
    lead.preferredDate ? `Preferred Date: ${lead.preferredDate}` : "",
    lead.preferredTime ? `Preferred Time: ${lead.preferredTime}` : "",
    lead.urgency ? `Urgency: ${lead.urgency}` : "",
    lead.notes ? `Notes: ${lead.notes}` : "",
    photoUrl ? `Photos: ${lead.photoPaths?.length ?? 0} uploaded — ${photoUrl}` : "Photos: none uploaded",
    "",
    `Submitted: ${new Date(lead.createdAt).toLocaleString("en-CA", { timeZone: "America/Toronto" })}`,
  ].filter(Boolean);

  const text = lines.join("\n");

  const html = `
    <div style="font-family: sans-serif; font-size: 14px; color: #0b0f17;">
      <h2 style="margin-bottom: 4px;">New Jojo's Lead</h2>
      <p style="color:#666; margin-top:0;">${lead.type === "quote" ? "Quote Request" : "Contact Form"}</p>
      <table cellpadding="4" style="border-collapse: collapse;">
        <tr><td><strong>Customer</strong></td><td>${lead.firstName} ${lead.lastName}</td></tr>
        <tr><td><strong>Phone</strong></td><td><a href="tel:${lead.phone}">${lead.phone}</a></td></tr>
        <tr><td><strong>Email</strong></td><td><a href="mailto:${lead.email}">${lead.email}</a></td></tr>
        ${lead.address ? `<tr><td><strong>Address</strong></td><td>${lead.address}</td></tr>` : ""}
        ${lead.service ? `<tr><td><strong>Service</strong></td><td>${lead.service}</td></tr>` : ""}
        <tr><td><strong>Items</strong></td><td>${itemsSummary(lead)}</td></tr>
        ${lead.estimatedLoad ? `<tr><td><strong>Estimated Load</strong></td><td>${lead.estimatedLoad}</td></tr>` : ""}
        ${lead.estimatedPrice ? `<tr><td><strong>Estimated Starting Price</strong></td><td>$${lead.estimatedPrice}</td></tr>` : ""}
        ${lead.preferredDate ? `<tr><td><strong>Preferred Date</strong></td><td>${lead.preferredDate}</td></tr>` : ""}
        ${lead.preferredTime ? `<tr><td><strong>Preferred Time</strong></td><td>${lead.preferredTime}</td></tr>` : ""}
        ${lead.urgency ? `<tr><td><strong>Urgency</strong></td><td>${lead.urgency}</td></tr>` : ""}
        ${lead.notes ? `<tr><td><strong>Notes</strong></td><td>${lead.notes}</td></tr>` : ""}
      </table>
      <p style="margin-top:16px;">
        <a href="tel:${lead.phone}" style="margin-right:12px;">CALL CUSTOMER</a>
        <a href="mailto:${lead.email}" style="margin-right:12px;">EMAIL CUSTOMER</a>
        ${photoUrl ? `<a href="${photoUrl}">VIEW PHOTOS (${lead.photoPaths?.length ?? 0})</a>` : ""}
      </p>
    </div>
  `;

  return { text, html };
}

export type SendResult = { status: "sent" | "skipped" | "failed"; error?: string };

export async function sendLeadEmail(lead: LeadRecord, photoUrl?: string): Promise<SendResult> {
  if (!isEmailConfigured()) {
    console.warn(
      "[email] GMAIL_USER/GMAIL_APP_PASSWORD not set in .env.local — skipping lead email notification. " +
        "See .env.local.example for setup instructions.",
    );
    return { status: "skipped", error: "GMAIL_USER/GMAIL_APP_PASSWORD not configured" };
  }

  const transporter = getTransporter();
  const { text, html } = buildEmailBody(lead, photoUrl);
  const to = notifyToAddress();

  try {
    await transporter.sendMail({
      from: `Jojo's Junk Removal Website <${process.env.GMAIL_USER}>`,
      to,
      subject: `NEW JOJO'S JUNK REMOVAL LEAD — ${lead.firstName} ${lead.lastName}`,
      text,
      html,
    });
    return { status: "sent" };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[email] Failed to send lead notification for lead ${lead.id}:`, message);
    return { status: "failed", error: message };
  }
}
