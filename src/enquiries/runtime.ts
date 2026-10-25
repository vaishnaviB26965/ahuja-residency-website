import "server-only";
import { after } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { Pool } from "pg";
import { PostgresEnquiryJournal } from "./journal.ts";
import { getSheetsEnvironment } from "./google-identity.ts";
import type { Enquiry } from "./enquiry.ts";
import type { SubmissionDependencies } from "./submission.ts";
import { siteOrigin, localizedPath } from "../i18n/public-urls.mjs";
import { getCmsPayload } from "../cms/get-payload.ts";
import { enquiryConfiguration, type EnquiryConfiguration, type EnquiryOperation } from "./configuration.ts";
import { verifyEnquiryDatabase, hostedEnquiryConnectionOptions } from "./database-access.ts";
import { enquiryHealthReady } from "./health.ts";
import { processEnquiryQueue } from "./worker.ts";
import { getMicrosoftMailBrokerToken, microsoftMailBrokerConnection } from "./microsoft-mail.ts";
import { dispatchMicrosoftStagingAlerts } from "./microsoft-alerts.ts";

const pools = new Map<EnquiryOperation, { url: string; pool: Pool }>();
let mailBrokerPool: Pool | undefined;

function stagingMailPool(config:EnquiryConfiguration){
  if(config.environment!=="preview"||config.staffMail!=="microsoft-staging")throw new Error("Microsoft staging mail is inactive");
  if(!mailBrokerPool){
    mailBrokerPool=new Pool({...microsoftMailBrokerConnection(config.databaseUrl,process.env.ENQUIRY_DATABASE_CA),
      max:1,connectionTimeoutMillis:5000,idleTimeoutMillis:10_000,query_timeout:25_000});
    mailBrokerPool.on("error",()=>console.error("enquiry_mail_connection_unavailable"));
  }
  return mailBrokerPool;
}

export function workerAuthorized(request: Request, secret = process.env.CRON_SECRET) {
  if (!secret || secret.length < 32) return false;
  const expected = Buffer.from(`Bearer ${secret}`);
  const actual = Buffer.from(request.headers.get("authorization") ?? "");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

async function storageRuntime(operation: EnquiryOperation) {
  const config = enquiryConfiguration(operation);
  if (!config) throw new Error("Enquiry operation inactive");
  const old = pools.get(operation);
  if (old && old.url !== config.databaseUrl) throw new Error("Enquiry connection changed; restart required");
  let pool = old?.pool;
  if (!pool) {
    pool = new Pool({ ...(config.hosted ? hostedEnquiryConnectionOptions(config.databaseUrl,process.env.ENQUIRY_DATABASE_CA)
      : {connectionString:config.databaseUrl}), max: 3, connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 10_000, query_timeout: 10_000 });
    pool.on("error", () => console.error("enquiry_database_connection_unavailable"));
    pools.set(operation, { url: config.databaseUrl, pool });
  }
  await verifyEnquiryDatabase(pool, config, operation);
  return { config, journal: new PostgresEnquiryJournal(pool) };
}

/** Salesforce stays off; synthetic staff mail requires its own Preview-only mode. */
export async function getEnquiryRuntime(): Promise<SubmissionDependencies & { recoveryReady: boolean }> {
  const { config, journal } = await storageRuntime("accept");
  const health = config.hosted ? await journal.health() : undefined;
  if (health && !enquiryHealthReady(health, config.environment === "production")) throw new Error("Enquiry worker requires attention");
  return {
    journal,
    routing: { sheets: { environment: getSheetsEnvironment(config.environment) }, salesforce: null,
      staffMail: config.staffMail ? { transport: config.staffMail } : null, guestMail: null },
    syntheticOnly: config.syntheticOnly, retentionDays: config.retentionDays, noticeVersion: config.noticeVersion,
    // Monitoring must detect a stopped TEST schedule even during supervised manual review.
    recoveryReady: health ? enquiryHealthReady(health) : false,
    resolveContext: resolveEnquiryContext,
    scheduleDelivery(reference) {
      // Next keeps the invocation alive; the committed journal survives interruption.
      after(async () => {
        try { await runEnquiryWorker(reference); }
        catch { console.error("enquiry_immediate_delivery_pending", { reference }); }
      });
    },
  };
}

async function resolveEnquiryContext(enquiry: Enquiry, rawPath: string, locale: "en" | "ja") {
  const path = rawPath.replace(/^\/(?:en|ja)(?=\/|$)/, "").replace(/\/$/, "") || "/";
  if ((rawPath.startsWith("/ja/") || rawPath === "/ja") !== (locale === "ja")) return undefined;
  const pageUrl = new URL(localizedPath(path, locale), siteOrigin).href;
  const staticKinds = { "/contact-us": "contact", "/managed-housing": "managed-housing", "/partner-with-us": "partner" };
  if (Object.hasOwn(staticKinds, path)) return staticKinds[path as keyof typeof staticKinds] === enquiry.kind ? { pageUrl } : undefined;
  const match = path.match(/^\/(hotels|service-apartments)\/([a-z0-9-]+)$/);
  if (!match || (match[1] === "hotels" ? "hotel" : "apartment") !== enquiry.kind) return undefined;
  const payload = await getCmsPayload();
  const result = await payload.find({ collection: "properties", overrideAccess: false, draft: false,
    locale, fallbackLocale: false, pagination: false, limit: 1, depth: 0,
    where: { and: [{ slug: { equals: match[2] } }, { propertyType: { equals: enquiry.kind === "hotel" ? "hotel" : "service-apartment" } }] },
  });
  const property = result.docs[0];
  return property ? { pageUrl, propertyId: String(property.id), propertyName: property.name } : undefined;
}

export async function runEnquiryWorker(reference?: string) {
  const { config, journal: store } = await storageRuntime("dispatch");
  return processEnquiryQueue(store,config.environment,{ reference,
    resendKey: config.staffMail === "resend-staging" ? process.env.ENQUIRY_RESEND_API_KEY : undefined,
    acquireMicrosoftToken: config.staffMail === "microsoft-staging"
      ? ()=>getMicrosoftMailBrokerToken(stagingMailPool(config)) : undefined });
}

export async function runStagingAlertWorker(){
  const config=enquiryConfiguration("dispatch");
  if(!config)throw new Error("Staging mail is inactive");
  return dispatchMicrosoftStagingAlerts(stagingMailPool(config));
}

export async function getEnquiryHealth() {
  const { config, journal } = await storageRuntime("dispatch");
  const health = await journal.health();
  return { ready: enquiryHealthReady(health, config.environment === "production"), health };
}
