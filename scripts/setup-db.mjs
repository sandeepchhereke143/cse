import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const url = process.env.DATABASE_URL?.trim();
if (!url) {
  console.error("Set DATABASE_URL to postgresql://USER:PASSWORD@localhost:5432/bhandari");
  process.exit(1);
}

const target = new URL(url);
const dbName = decodeURIComponent(target.pathname.replace(/^\//, ""));
if (!/^[a-z_][a-z0-9_]*$/.test(dbName)) {
  console.error("The database name in DATABASE_URL must be a simple name such as bhandari.");
  process.exit(1);
}

const admin = new URL(url);
admin.pathname = "/postgres";

const adminPool = new pg.Pool({ connectionString: admin.toString(), max: 1 });
const existing = await adminPool.query("SELECT 1 FROM pg_database WHERE datname = $1", [dbName]);
if (existing.rowCount === 0) {
  await adminPool.query(`CREATE DATABASE ${pg.escapeIdentifier(dbName)}`);
  console.log(`Created database ${dbName}.`);
} else {
  console.log(`Database ${dbName} already exists.`);
}
await adminPool.end();

const pool = new pg.Pool({ connectionString: url, max: 1 });
const schema = fs.readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf8");
await pool.query(schema);
await pool.end();
console.log(`Enquiry table is ready in ${dbName}.`);
