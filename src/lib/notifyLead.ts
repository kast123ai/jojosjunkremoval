import type { LeadRecord } from "@/lib/db/leads";
import { updateLeadNotificationStatus } from "@/lib/db/leads";
import { sendLeadEmail } from "@/lib/email/sendLeadEmail";
import { sendLeadSms } from "@/lib/sms/sendLeadSms";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function notifyNewLead(lead: LeadRecord): Promise<void> {
  const photoUrl =
    lead.photoPaths && lead.photoPaths.length > 0
      ? `${siteUrl}/api/photos/${lead.id}?token=${lead.photoAccessToken}`
      : undefined;

  const [emailResult, smsResult] = await Promise.all([
    sendLeadEmail(lead, photoUrl),
    sendLeadSms(lead, photoUrl),
  ]);

  await updateLeadNotificationStatus(lead.id, {
    emailStatus: emailResult.status,
    emailError: emailResult.error,
    smsStatus: smsResult.status,
    smsError: smsResult.error,
  });

  if (emailResult.status === "failed") {
    console.error(`[notifyNewLead] EMAIL FAILED for lead ${lead.id}: ${emailResult.error}`);
  }
  if (emailResult.status === "skipped") {
    console.warn(
      `[notifyNewLead] Lead ${lead.id} saved, but NO EMAIL WAS SENT (not configured). ` +
        `The customer saw a success message; you were not notified. Set up GMAIL_USER/GMAIL_APP_PASSWORD in .env.local.`,
    );
  }
}
