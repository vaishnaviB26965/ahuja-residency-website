import type { Pool } from "pg";
import type { EnquiryConfiguration, EnquiryOperation } from "./configuration.ts";
import { GOOGLE_SHEETS_PROJECT } from "./google-identity.ts";

export function enquiryDatabaseRole(environment: "preview" | "production", operation: EnquiryOperation) {
  return `ahuja_enquiry_${operation === "accept" ? "accept" : "worker"}_${environment === "production" ? "prod" : "test"}`;
}

/** Keep certificate validation explicit; URL sslmode otherwise replaces pg's CA options. */
export function hostedEnquiryConnectionOptions(value: string, ca?: string) {
  const url = new URL(value);
  if (url.searchParams.get("sslmode") !== "verify-full" || url.searchParams.size !== 1) throw new Error("Verified database TLS required");
  url.searchParams.delete("sslmode");
  return { connectionString: url.href, ssl: { rejectUnauthorized: true,
    ...(ca ? { ca: ca.replaceAll("\\n", "\n") } : {}) } };
}

/** Check effective grants and owner-controlled environment binding, not a boolean env flag. */
export async function verifyEnquiryDatabase(pool: Pick<Pool, "query">, config: EnquiryConfiguration, operation: EnquiryOperation) {
  if (!config.hosted) return;
  if (config.environment === "development") throw new Error("Hosted enquiry environment required");
  const result = await pool.query(`SELECT current_user AS role,
    r.rolsuper OR r.rolcreaterole OR r.rolcreatedb OR r.rolbypassrls AS privileged,
    EXISTS (SELECT 1 FROM pg_auth_members m WHERE m.member=r.oid) AS member_of_role,
    has_database_privilege(current_database(),'CREATE') AS database_create,
    has_database_privilege(current_database(),'TEMPORARY') AS database_temp,
    has_schema_privilege('enquiry','CREATE') AS schema_create,
    has_schema_privilege('public','CREATE') AS public_create,
    EXISTS (SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
      WHERE n.nspname='enquiry' AND pg_has_role(c.relowner,'MEMBER')) AS owns_enquiry,
    has_table_privilege('enquiry.requests','SELECT') AND has_table_privilege('enquiry.tasks','SELECT') AS can_read,
    has_table_privilege('enquiry.requests','INSERT') AND has_table_privilege('enquiry.tasks','INSERT') AS can_accept,
    has_table_privilege('enquiry.tasks','UPDATE') AND has_table_privilege('enquiry.requests','DELETE')
      AND has_table_privilege('enquiry.worker_status','INSERT') AND has_table_privilege('enquiry.worker_status','UPDATE') AS can_dispatch,
    has_any_column_privilege('enquiry.tasks','UPDATE') OR has_table_privilege('enquiry.requests','DELETE')
      OR has_any_column_privilege('enquiry.worker_status','INSERT') OR has_any_column_privilege('enquiry.worker_status','UPDATE') AS forbidden_accept,
    has_any_column_privilege('enquiry.requests','INSERT') OR has_any_column_privilege('enquiry.tasks','INSERT') AS forbidden_dispatch,
    has_any_column_privilege('enquiry.requests','UPDATE') OR has_table_privilege('enquiry.requests','TRUNCATE')
      OR has_table_privilege('enquiry.tasks','DELETE') OR has_table_privilege('enquiry.tasks','TRUNCATE')
      OR has_any_column_privilege('enquiry.configuration','INSERT') OR has_any_column_privilege('enquiry.configuration','UPDATE')
      OR has_table_privilege('enquiry.configuration','DELETE') OR has_table_privilege('enquiry.configuration','TRUNCATE')
      OR has_table_privilege('enquiry.worker_status','DELETE') OR has_table_privilege('enquiry.worker_status','TRUNCATE') AS can_rewrite,
    c.environment,c.project_id,c.schema_version,c.notice_version,c.retention_days
    FROM pg_roles r CROSS JOIN enquiry.configuration c WHERE r.rolname=current_user AND c.singleton`);
  const row = result.rows[0];
  if (result.rows.length !== 1 || row.role !== enquiryDatabaseRole(config.environment, operation) ||
    row.privileged || row.member_of_role || row.database_create || row.database_temp || row.schema_create || row.public_create || row.owns_enquiry || row.can_rewrite || !row.can_read ||
    (operation === "accept" ? !row.can_accept || row.forbidden_accept : !row.can_dispatch || row.forbidden_dispatch) ||
    row.environment !== config.environment || row.project_id !== GOOGLE_SHEETS_PROJECT.vercelProjectId || row.schema_version !== 1 ||
    row.notice_version !== config.noticeVersion || row.retention_days !== config.retentionDays) {
    throw new Error("Enquiry database access or environment binding is not approved");
  }
}
