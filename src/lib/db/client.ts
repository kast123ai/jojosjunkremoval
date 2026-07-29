// Uses the HTTP-only libsql client (no native bindings) so behavior is
// identical locally and on serverless platforms like Netlify — see README
// for why the native @libsql/client build was dropped.
import { createClient, type Client } from "@libsql/client/http";

declare global {
  var __jojosDbPromise: Promise<Client> | undefined;
}

async function initDb(): Promise<Client> {
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (!url) {
    throw new Error(
      "TURSO_DATABASE_URL is not set. Create a free database at https://turso.tech and add " +
        "TURSO_DATABASE_URL / TURSO_AUTH_TOKEN to .env.local — see .env.local.example.",
    );
  }

  const client = createClient({ url, authToken, intMode: "number" });

  await client.executeMultiple(`
    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      created_at TEXT NOT NULL,
      type TEXT NOT NULL,
      first_name TEXT,
      last_name TEXT,
      phone TEXT,
      email TEXT,
      address TEXT,
      service TEXT,
      items_json TEXT,
      item_notes TEXT,
      estimated_load TEXT,
      estimated_price INTEGER,
      preferred_date TEXT,
      preferred_time TEXT,
      urgency TEXT,
      notes TEXT,
      photo_paths_json TEXT,
      photo_access_token TEXT,
      status TEXT NOT NULL DEFAULT 'NEW',
      email_status TEXT NOT NULL DEFAULT 'skipped',
      email_error TEXT,
      sms_status TEXT NOT NULL DEFAULT 'skipped',
      sms_error TEXT
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      created_at TEXT NOT NULL,
      name TEXT NOT NULL,
      rating INTEGER NOT NULL,
      comment TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      moderation_token TEXT NOT NULL
    );
  `);

  // Safe no-op if these columns already exist (older databases from before
  // notification-status tracking was added).
  for (const stmt of [
    `ALTER TABLE leads ADD COLUMN email_status TEXT NOT NULL DEFAULT 'skipped'`,
    `ALTER TABLE leads ADD COLUMN email_error TEXT`,
    `ALTER TABLE leads ADD COLUMN sms_status TEXT NOT NULL DEFAULT 'skipped'`,
    `ALTER TABLE leads ADD COLUMN sms_error TEXT`,
  ]) {
    try {
      await client.execute(stmt);
    } catch {
      // column already exists — fine
    }
  }

  return client;
}

export function getDb(): Promise<Client> {
  if (!globalThis.__jojosDbPromise) {
    globalThis.__jojosDbPromise = initDb();
  }
  return globalThis.__jojosDbPromise;
}
