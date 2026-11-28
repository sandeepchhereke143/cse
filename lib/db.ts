import { Pool } from "pg";

const globalForPg = globalThis as typeof globalThis & { bhandariPool?: Pool };

export function databaseUrl() {
  return process.env.DATABASE_URL?.trim() || "";
}

export function getPool() {
  const connectionString = databaseUrl();
  if (!connectionString) throw new Error("DATABASE_URL is not set");
  if (!globalForPg.bhandariPool) {
    globalForPg.bhandariPool = new Pool({ connectionString, max: 5 });
  }
  return globalForPg.bhandariPool;
}

let ready: Promise<void> | null = null;

export function ensureEnquiryTable() {
  if (!ready) {
    ready = getPool()
      .query(`
        CREATE TABLE IF NOT EXISTS enquiries (
          id uuid PRIMARY KEY,
          received_at timestamptz NOT NULL DEFAULT now(),
          enquiry_type text NOT NULL,
          name text NOT NULL,
          mobile text NOT NULL,
          email text NOT NULL DEFAULT '',
          event_type text NOT NULL DEFAULT '',
          preferred_date date,
          guest_count integer,
          venue text NOT NULL DEFAULT '',
          service_location text NOT NULL DEFAULT '',
          message text NOT NULL DEFAULT ''
        );
        CREATE INDEX IF NOT EXISTS enquiries_received_at_idx ON enquiries (received_at DESC);
      `)
      .then(() => undefined)
      .catch((error: unknown) => {
        ready = null;
        throw error;
      });
  }
  return ready;
}
