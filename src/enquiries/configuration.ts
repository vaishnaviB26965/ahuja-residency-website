import { GOOGLE_SHEETS_PROJECT, type SheetsEnvironment } from "./google-identity.ts";

export type EnquiryOperation = "accept" | "dispatch";
export type EnquiryConfiguration = {
  databaseUrl: string;
  environment: SheetsEnvironment;
  hosted: boolean;
  syntheticOnly: boolean;
  retentionDays: number;
  noticeVersion: string;
  staffMail?: "resend-staging" | "microsoft-staging";
};

export const LIVE_ENQUIRY_NOTICE_VERSION = "sheets-enquiry-v1";
export const TEST_ENQUIRY_NOTICE_VERSION = "synthetic-test-only-v1";

/** CRM stays off. Optional staff mail is synthetic, Preview-only and separately enabled. */
export function enquiryConfiguration(operation: EnquiryOperation, env: Readonly<Record<string,string|undefined>> = process.env): EnquiryConfiguration | undefined {
  const flag = operation === "accept" ? env.ENQUIRY_ACCEPT_ENABLED : env.ENQUIRY_DISPATCH_ENABLED;
  if (flag !== "test-only" && flag !== "sheets-only") return undefined;
  const hosted = env.VERCEL === "1";
  const staffMail = env.ENQUIRY_STAFF_MAIL_MODE || undefined;
  if (staffMail !== undefined && (!["resend-staging","microsoft-staging"].includes(staffMail) || !hosted ||
    env.VERCEL_ENV !== "preview" || env.VERCEL_PROJECT_ID !== GOOGLE_SHEETS_PROJECT.vercelProjectId ||
    (staffMail === "resend-staging" && !/^re_[A-Za-z0-9_-]{15,}$/.test(env.ENQUIRY_RESEND_API_KEY ?? "")))) {
    throw new Error("Staging mail requires the approved Preview and provider authorization");
  }
  if (!hosted) {
    if (flag !== "test-only" || (env.VERCEL_ENV && env.VERCEL_ENV !== "development")) return undefined;
    const value = env.ENQUIRY_DATABASE_URL;
    if (!value) throw new Error("Separate local rehearsal database required");
    const url = new URL(value);
    if (!["postgres:", "postgresql:"].includes(url.protocol) ||
      !["127.0.0.1", "localhost", "[::1]"].includes(url.hostname) || !url.pathname.endsWith("_enquiry_rehearsal")) {
      throw new Error("Separate local rehearsal database required");
    }
    return { databaseUrl: value, environment: "development", hosted: false, syntheticOnly: true,
      retentionDays: 1, noticeVersion: TEST_ENQUIRY_NOTICE_VERSION };
  }
  const environment = env.VERCEL_ENV;
  if (env.VERCEL_PROJECT_ID !== GOOGLE_SHEETS_PROJECT.vercelProjectId ||
    (environment !== "production" && environment !== "preview") ||
    (environment === "production" ? flag !== "sheets-only" : flag !== "test-only")) {
    throw new Error("Enquiry environment does not match the approved route");
  }
  const value = operation === "accept" ? env.ENQUIRY_ACCEPT_DATABASE_URL : env.ENQUIRY_WORKER_DATABASE_URL;
  if (!value) throw new Error("Separate enquiry database identity required");
  const url = new URL(value);
  if (!["postgres:", "postgresql:"].includes(url.protocol) || !url.username || !url.password ||
    ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname) || url.hash || url.searchParams.get("sslmode") !== "verify-full" ||
    url.searchParams.size !== 1) {
    throw new Error("Hosted enquiry database requires verified TLS and a scoped identity");
  }
  const syntheticOnly = environment === "preview";
  const retentionDays = syntheticOnly ? 1 : Number(env.ENQUIRY_RETENTION_DAYS);
  if (!Number.isInteger(retentionDays) || retentionDays < 1 || retentionDays > 365 ||
    (!syntheticOnly && env.ENQUIRY_NOTICE_VERSION !== LIVE_ENQUIRY_NOTICE_VERSION)) {
    throw new Error("Explicit enquiry notice and retention required");
  }
  return { databaseUrl: value, environment, hosted: true, syntheticOnly, retentionDays,
    noticeVersion: syntheticOnly ? TEST_ENQUIRY_NOTICE_VERSION : LIVE_ENQUIRY_NOTICE_VERSION,
    ...(staffMail ? { staffMail: staffMail as EnquiryConfiguration["staffMail"] } : {}) };
}
