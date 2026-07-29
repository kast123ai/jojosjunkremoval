import type { Review } from "@/lib/db/reviews";
import { getTransporter, isEmailConfigured, notifyToAddress } from "./transporter";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function sendReviewModerationEmail(
  review: Review & { moderationToken: string },
): Promise<{ status: "sent" | "skipped" | "failed"; error?: string }> {
  if (!isEmailConfigured()) {
    console.warn(
      "[email] GMAIL_USER/GMAIL_APP_PASSWORD not set — skipping review moderation email. " +
        `The review is saved as "pending" — approve it directly via the database if needed.`,
    );
    return { status: "skipped", error: "GMAIL_USER/GMAIL_APP_PASSWORD not configured" };
  }

  const approveUrl = `${siteUrl}/api/reviews/${review.id}?token=${review.moderationToken}&action=approve`;
  const rejectUrl = `${siteUrl}/api/reviews/${review.id}?token=${review.moderationToken}&action=reject`;
  const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

  const text = [
    "NEW REVIEW SUBMITTED — needs your approval before it goes live",
    "",
    `From: ${review.name}`,
    `Rating: ${stars} (${review.rating}/5)`,
    `Review: ${review.comment}`,
    "",
    `Approve (publish on site): ${approveUrl}`,
    `Reject (do not publish): ${rejectUrl}`,
  ].join("\n");

  const html = `
    <div style="font-family: sans-serif; font-size: 14px; color: #0b0f17;">
      <h2 style="margin-bottom: 4px;">New Review Submitted</h2>
      <p style="color:#666; margin-top:0;">This won't appear on the site until you approve it.</p>
      <p><strong>${review.name}</strong> &mdash; ${stars} (${review.rating}/5)</p>
      <p style="white-space: pre-wrap; border-left: 3px solid #ddd; padding-left: 12px;">${review.comment}</p>
      <p style="margin-top:20px;">
        <a href="${approveUrl}" style="background:#74b32e;color:#0a0a0a;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:bold;margin-right:12px;">APPROVE &amp; PUBLISH</a>
        <a href="${rejectUrl}" style="background:#c0392b;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:bold;">REJECT</a>
      </p>
    </div>
  `;

  try {
    await getTransporter().sendMail({
      from: `Jojo's Junk Removal Website <${process.env.GMAIL_USER}>`,
      to: notifyToAddress(),
      subject: `NEW REVIEW from ${review.name} — approval needed`,
      text,
      html,
    });
    return { status: "sent" };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[email] Failed to send review moderation email for review ${review.id}:`, message);
    return { status: "failed", error: message };
  }
}
