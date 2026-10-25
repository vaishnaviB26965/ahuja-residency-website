import { randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { Pool } from "pg";

// Explicit local-only rehearsal. Run with the repository's Docker .env, never hosted credentials.
const output = process.argv[2];
if (!output?.startsWith("/private/tmp/")) throw new Error("Use a private temporary output path");
const url = new URL("postgresql://127.0.0.1");
url.port = process.env.POSTGRES_PORT ?? "5433";
url.username = process.env.POSTGRES_USER ?? "";
url.password = process.env.POSTGRES_PASSWORD ?? "";
url.pathname = process.env.POSTGRES_DB ?? "";
if (!url.username || !url.password || !url.pathname) throw new Error("Local Docker configuration required");
const database = "ahuja_enquiry_rehearsal";
const admin = new Pool({ connectionString: url.href });
try {
  const exists = await admin.query("SELECT 1 FROM pg_database WHERE datname=$1", [database]);
  if (!exists.rowCount) await admin.query(`CREATE DATABASE ${database}`);
} finally { await admin.end(); }
url.pathname = database;
const pool = new Pool({ connectionString: url.href });
try { await pool.query(await readFile(new URL("../src/enquiries/journal.sql", import.meta.url), "utf8")); }
finally { await pool.end(); }
await writeFile(output, [
  `ENQUIRY_DATABASE_URL=${url.href}`, `ENQUIRY_TEST_DATABASE_URL=${url.href}`,
  "ENQUIRY_ACCEPT_ENABLED=test-only", "ENQUIRY_DISPATCH_ENABLED=test-only", `CRON_SECRET=${randomBytes(32).toString("hex")}`, "",
].join("\n"), { mode: 0o600 });
console.log("Isolated local synthetic rehearsal database and private temporary configuration prepared.");
