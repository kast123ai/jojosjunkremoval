import { randomUUID } from "node:crypto";
import { getDb } from "./client";

export type LeadStatus = "NEW" | "CONTACTED" | "QUOTE_SENT" | "BOOKED" | "COMPLETED" | "CANCELLED";

export type NewLead = {
  type: "quote" | "contact";
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address?: string;
  service?: string;
  items?: { name: string; quantity: number }[];
  itemNotes?: string;
  estimatedLoad?: string;
  estimatedPrice?: number;
  preferredDate?: string;
  preferredTime?: string;
  urgency?: string;
  notes?: string;
  photoPaths?: string[];
};

export type LeadRecord = NewLead & {
  id: string;
  createdAt: string;
  photoAccessToken: string;
  status: LeadStatus;
};

/**
 * Always returns a usable LeadRecord, even if the database write fails —
 * instant notification (email/SMS) is the critical path and must not be
 * blocked by a database outage or misconfiguration. Persistence failures
 * are logged loudly instead.
 */
export async function insertLead(lead: NewLead, presetId?: string): Promise<LeadRecord> {
  const id = presetId ?? randomUUID();
  const createdAt = new Date().toISOString();
  const photoAccessToken = randomUUID().replace(/-/g, "");

  try {
    const db = await getDb();
    await db.execute({
      sql: `INSERT INTO leads (
        id, created_at, type, first_name, last_name, phone, email, address,
        service, items_json, item_notes, estimated_load, estimated_price,
        preferred_date, preferred_time, urgency, notes, photo_paths_json,
        photo_access_token, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        id,
        createdAt,
        lead.type,
        lead.firstName,
        lead.lastName,
        lead.phone,
        lead.email,
        lead.address ?? "",
        lead.service ?? "",
        JSON.stringify(lead.items ?? []),
        lead.itemNotes ?? "",
        lead.estimatedLoad ?? "",
        lead.estimatedPrice ?? null,
        lead.preferredDate ?? "",
        lead.preferredTime ?? "",
        lead.urgency ?? "",
        lead.notes ?? "",
        JSON.stringify(lead.photoPaths ?? []),
        photoAccessToken,
        "NEW",
      ],
    });
  } catch (err) {
    console.error(
      `[insertLead] DATABASE WRITE FAILED for lead ${id} — the lead was NOT saved to the database, ` +
        `but notification will still be attempted. Fix TURSO_DATABASE_URL/TURSO_AUTH_TOKEN.`,
      err instanceof Error ? err.message : err,
    );
  }

  return { ...lead, id, createdAt, photoAccessToken, status: "NEW" };
}

export type NotificationOutcome = "sent" | "skipped" | "failed";

export async function updateLeadNotificationStatus(
  id: string,
  fields: {
    emailStatus: NotificationOutcome;
    emailError?: string;
    smsStatus: NotificationOutcome;
    smsError?: string;
  },
): Promise<void> {
  try {
    const db = await getDb();
    await db.execute({
      sql: `UPDATE leads SET email_status = ?, email_error = ?, sms_status = ?, sms_error = ? WHERE id = ?`,
      args: [fields.emailStatus, fields.emailError ?? null, fields.smsStatus, fields.smsError ?? null, id],
    });
  } catch (err) {
    console.error(
      `[updateLeadNotificationStatus] Failed to record notification status for lead ${id}:`,
      err instanceof Error ? err.message : err,
    );
  }
}

export async function getLeadPhotoAccess(
  leadId: string,
): Promise<{ photoAccessToken: string; photoPaths: string[] } | undefined> {
  const db = await getDb();
  const result = await db.execute({
    sql: `SELECT photo_access_token, photo_paths_json FROM leads WHERE id = ?`,
    args: [leadId],
  });
  const row = result.rows[0] as unknown as
    | { photo_access_token: string; photo_paths_json: string }
    | undefined;
  if (!row) return undefined;
  return {
    photoAccessToken: row.photo_access_token,
    photoPaths: JSON.parse(row.photo_paths_json || "[]"),
  };
}
