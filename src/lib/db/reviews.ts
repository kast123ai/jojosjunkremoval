import { randomUUID } from "node:crypto";
import { getDb } from "./client";

export type ReviewStatus = "pending" | "approved" | "rejected";

export type Review = {
  id: string;
  createdAt: string;
  name: string;
  rating: number;
  comment: string;
  status: ReviewStatus;
};

type ReviewRow = {
  id: string;
  created_at: string;
  name: string;
  rating: number;
  comment: string;
  status: ReviewStatus;
};

function fromRow(row: ReviewRow): Review {
  return {
    id: row.id,
    createdAt: row.created_at,
    name: row.name,
    rating: row.rating,
    comment: row.comment,
    status: row.status,
  };
}

export async function insertReview(input: {
  name: string;
  rating: number;
  comment: string;
  status?: ReviewStatus;
}): Promise<Review & { moderationToken: string }> {
  const db = await getDb();
  const id = randomUUID();
  const createdAt = new Date().toISOString();
  const moderationToken = randomUUID().replace(/-/g, "");
  const status = input.status ?? "pending";

  await db.execute({
    sql: `INSERT INTO reviews (id, created_at, name, rating, comment, status, moderation_token)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [id, createdAt, input.name, input.rating, input.comment, status, moderationToken],
  });

  return { id, createdAt, name: input.name, rating: input.rating, comment: input.comment, status, moderationToken };
}

export async function getApprovedReviews(limit = 6): Promise<Review[]> {
  const db = await getDb();
  const result = await db.execute({
    sql: `SELECT * FROM reviews WHERE status = 'approved' ORDER BY created_at DESC LIMIT ?`,
    args: [limit],
  });
  return (result.rows as unknown as ReviewRow[]).map(fromRow);
}

export async function getReviewByModerationToken(
  id: string,
  token: string,
): Promise<(Review & { moderationToken: string }) | undefined> {
  const db = await getDb();
  const result = await db.execute({ sql: `SELECT * FROM reviews WHERE id = ?`, args: [id] });
  const row = result.rows[0] as unknown as (ReviewRow & { moderation_token: string }) | undefined;
  if (!row || row.moderation_token !== token) return undefined;
  return { ...fromRow(row), moderationToken: row.moderation_token };
}

export async function setReviewStatus(id: string, status: ReviewStatus): Promise<void> {
  const db = await getDb();
  await db.execute({ sql: `UPDATE reviews SET status = ? WHERE id = ?`, args: [status, id] });
}
