import { readFile } from "node:fs/promises";
import type { Pool } from "pg";
import { enquiryDatabaseRole } from "./database-access.ts";
import { GOOGLE_SHEETS_PROJECT } from "./google-identity.ts";

export type DatabaseBinding = { environment: "preview" | "production"; noticeVersion: string; retentionDays: number };

/** Explicit migration-owner operation for an isolated database; never called by routes. */
export async function prepareEnquiryDatabase(pool: Pool, binding: DatabaseBinding, passwords: { accept: string; dispatch: string }) {
  if (!["preview", "production"].includes(binding.environment) || !/^[a-z0-9-]{1,80}$/.test(binding.noticeVersion) ||
    !Number.isInteger(binding.retentionDays) || binding.retentionDays < 1 || binding.retentionDays > 365 ||
    Object.values(passwords).some((value) => !/^[a-f0-9]{64}$/.test(value))) throw new Error("Invalid enquiry database setup");
  const roles = { accept: enquiryDatabaseRole(binding.environment, "accept"), dispatch: enquiryDatabaseRole(binding.environment, "dispatch") };
  const schema = await readFile(new URL("./journal.sql", import.meta.url), "utf8");
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(246813581)");
    const databaseName = (await client.query("SELECT current_database() AS name")).rows[0].name as string;
    if (["postgres", "template0", "template1"].includes(databaseName)) throw new Error("Use a private enquiry database, not the provider's default database");
    const databaseIdentifier = `"${databaseName.replaceAll('"', '""')}"`;
    const occupied = await client.query(`SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
      WHERE n.nspname='public' AND c.relkind IN ('r','p') LIMIT 1`);
    if (occupied.rowCount) throw new Error("Use an isolated enquiry database, not a CMS/application database");
    const existing = await client.query("SELECT 1 FROM pg_roles WHERE rolname=ANY($1::text[])", [Object.values(roles)]);
    if (existing.rowCount) throw new Error("Enquiry roles already exist; verify the saved credentials instead of reprovisioning");
    await client.query(schema);
    // These are dedicated logical databases; keep platform/CMS and peer runtime roles out.
    await client.query(`REVOKE ALL ON DATABASE ${databaseIdentifier} FROM PUBLIC`);
    await client.query("REVOKE CREATE ON SCHEMA public FROM PUBLIC");
    const prior = await client.query("SELECT 1 FROM enquiry.configuration");
    const requests = await client.query("SELECT 1 FROM enquiry.requests LIMIT 1");
    if (prior.rowCount || requests.rowCount) throw new Error("Enquiry database already bound; do not replace its environment");
    await client.query(`INSERT INTO enquiry.configuration(singleton,schema_version,project_id,environment,notice_version,retention_days)
      VALUES(true,1,$1,$2,$3,$4)`, [GOOGLE_SHEETS_PROJECT.vercelProjectId,binding.environment,binding.noticeVersion,binding.retentionDays]);
    // Names are fixed; the generated password literal is restricted to hexadecimal above.
    for (const operation of ["accept", "dispatch"] as const) {
      await client.query(`CREATE ROLE ${roles[operation]} LOGIN PASSWORD '${passwords[operation]}'
        NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION NOBYPASSRLS CONNECTION LIMIT 5`);
      await client.query(`GRANT CONNECT ON DATABASE ${databaseIdentifier} TO ${roles[operation]}`);
      await client.query(`GRANT USAGE ON SCHEMA enquiry TO ${roles[operation]}`);
      await client.query(`GRANT SELECT ON enquiry.requests,enquiry.tasks,enquiry.configuration,enquiry.worker_status TO ${roles[operation]}`);
    }
    await client.query(`GRANT INSERT ON enquiry.requests,enquiry.tasks TO ${roles.accept}`);
    await client.query(`GRANT UPDATE ON enquiry.tasks TO ${roles.dispatch}`);
    await client.query(`GRANT DELETE ON enquiry.requests TO ${roles.dispatch}`);
    await client.query(`GRANT INSERT,UPDATE ON enquiry.worker_status TO ${roles.dispatch}`);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally { client.release(); }
}
