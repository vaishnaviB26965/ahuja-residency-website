import { randomBytes } from "node:crypto";
import { readFile, writeFile, stat } from "node:fs/promises";
import { parseEnv } from "node:util";
import { Pool } from "pg";
import { prepareEnquiryDatabase } from "../src/enquiries/database-provisioning.ts";
import { enquiryDatabaseRole, verifyEnquiryDatabase, hostedEnquiryConnectionOptions } from "../src/enquiries/database-access.ts";
import { enquiryConfiguration, LIVE_ENQUIRY_NOTICE_VERSION, TEST_ENQUIRY_NOTICE_VERSION } from "../src/enquiries/configuration.ts";
import { GOOGLE_SHEETS_PROJECT } from "../src/enquiries/google-identity.ts";

async function main() {
  const [environment, output, option] = process.argv.slice(2);
  if ((environment !== "preview" && environment !== "production") || !/^\/private\/tmp\/ahuja-[a-z0-9-]+\.env$/.test(output ?? "") ||
    (option && option !== "--verify")) throw new Error("Use preview|production and a new private temporary env path");
  if (option === "--verify") {
    if ((await stat(output)).mode & 0o077) throw new Error("Private file permissions required");
    const env: Record<string,string|undefined> = { ...parseEnv(await readFile(output,"utf8")), VERCEL: "1", VERCEL_ENV: environment,
      VERCEL_PROJECT_ID: GOOGLE_SHEETS_PROJECT.vercelProjectId,
      ENQUIRY_ACCEPT_ENABLED: environment === "production" ? "sheets-only" : "test-only",
      ENQUIRY_DISPATCH_ENABLED: environment === "production" ? "sheets-only" : "test-only" };
    for (const operation of ["accept","dispatch"] as const) {
      const config = enquiryConfiguration(operation, env)!;
      const pool = new Pool({ ...hostedEnquiryConnectionOptions(config.databaseUrl,env.ENQUIRY_DATABASE_CA ?? process.env.ENQUIRY_DATABASE_CA),
        max:1, connectionTimeoutMillis:8000, query_timeout:8000 });
      try { await verifyEnquiryDatabase(pool,config,operation); } finally { await pool.end(); }
    }
    console.log("Verified both runtime identities, effective grants and environment binding. No rows delivered.");
    return;
  }
  const adminUrl = new URL(process.env.ENQUIRY_SETUP_DATABASE_URL ?? "");
  if (!["postgres:","postgresql:"].includes(adminUrl.protocol) || !adminUrl.username || !adminUrl.password ||
    adminUrl.searchParams.get("sslmode") !== "verify-full" || adminUrl.searchParams.size !== 1 ||
    ["localhost","127.0.0.1","[::1]"].includes(adminUrl.hostname)) throw new Error("Isolated hosted database owner with verified TLS required");
  const retentionDays = environment === "preview" ? 1 : Number(process.env.ENQUIRY_RETENTION_DAYS);
  const noticeVersion = environment === "preview" ? TEST_ENQUIRY_NOTICE_VERSION : process.env.ENQUIRY_NOTICE_VERSION;
  if (!Number.isInteger(retentionDays) || retentionDays<1 || retentionDays>365 ||
    (environment === "production" && noticeVersion !== LIVE_ENQUIRY_NOTICE_VERSION)) throw new Error("Approved notice and retention required");
  const passwords = { accept: randomBytes(32).toString("hex"), dispatch: randomBytes(32).toString("hex") };
  const databaseName = environment === "production" ? "ahuja_enquiries_prod" : "ahuja_enquiries_test";
  const config: Record<string,string> = {};
  for (const operation of ["accept","dispatch"] as const) {
    const url = new URL(adminUrl);
    // Supabase transaction poolers route custom roles as role.project-ref.
    const suffix = adminUrl.hostname.endsWith(".pooler.supabase.com") && adminUrl.username.includes(".")
      ? adminUrl.username.slice(adminUrl.username.indexOf(".")) : "";
    url.username = `${enquiryDatabaseRole(environment,operation)}${suffix}`;
    url.password = passwords[operation];
    url.pathname = databaseName;
    if (url.hostname.endsWith(".pooler.supabase.com")) url.port = "6543";
    config[operation === "accept" ? "ENQUIRY_ACCEPT_DATABASE_URL" : "ENQUIRY_WORKER_DATABASE_URL"] = url.href;
  }
  // Save recovery material before any CREATE ROLE. Never overwrite or print it.
  await writeFile(output, Object.entries({ ...config, ...(process.env.ENQUIRY_DATABASE_CA ? { ENQUIRY_DATABASE_CA:process.env.ENQUIRY_DATABASE_CA } : {}),
    ENQUIRY_ACCEPT_ENABLED:"", ENQUIRY_DISPATCH_ENABLED:"",
    ENQUIRY_RETENTION_DAYS:String(retentionDays), ENQUIRY_NOTICE_VERSION:noticeVersion!, CRON_SECRET:randomBytes(32).toString("hex") })
    .map(([key,value])=>`${key}=${JSON.stringify(value)}`).join("\n")+"\n", {mode:0o600,flag:"wx"});
  const pool = new Pool({...hostedEnquiryConnectionOptions(adminUrl.href,process.env.ENQUIRY_DATABASE_CA),max:1,connectionTimeoutMillis:8000,query_timeout:10000});
  try {
    const existing = await pool.query("SELECT 1 FROM pg_database WHERE datname=$1", [databaseName]);
    if (existing.rowCount) throw new Error("Private enquiry database already exists; inspect and verify saved recovery material");
    // Fixed names, default provider database stays untouched. Do not drop/rebind on failure.
    await pool.query(`CREATE DATABASE ${databaseName} TEMPLATE template0`);
    const privateUrl = new URL(adminUrl); privateUrl.pathname = databaseName;
    const privatePool = new Pool({...hostedEnquiryConnectionOptions(privateUrl.href,process.env.ENQUIRY_DATABASE_CA),max:1,connectionTimeoutMillis:8000,query_timeout:10000});
    try { await prepareEnquiryDatabase(privatePool,{environment,retentionDays,noticeVersion:noticeVersion!},passwords); }
    finally { await privatePool.end(); }
  }
  finally { await pool.end(); }
  console.log("Prepared isolated enquiry schema and two limited runtime identities. Private recovery file saved; activation remains off. Run --verify next.");
}

main().catch(()=>{
  console.error("Enquiry database setup/verification did not complete. Keep any private recovery file; inspect state before retrying. No secret values are printed.");
  process.exitCode=1;
});
