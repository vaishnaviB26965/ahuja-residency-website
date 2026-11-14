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
import { enquiryAcceptanceReady, enquiryHealthReady } from "./health.ts";
import { processEnquiryQueue } from "./worker.ts";
import { getMicrosoftMailBrokerToken, microsoftMailBrokerConnection } from "./microsoft-mail.ts";
import { dispatchMicrosoftStagingAlerts } from "./microsoft-alerts.ts";
import { getVerifiedSalesforceToken } from "./salesforce-connection.ts";
import { reconcileSalesforceLead } from "./salesforce-reconciliation.ts";
import { isProductionSalesforceTask } from "./production-salesforce.ts";
import { resolvePublishedVenueContext, venueEnquiryPages } from "./venue-context.ts";
import { pageEditorSlug } from "../cms/page-editor-schema.ts";

const pools = new Map<EnquiryOperation, { url: string; pool: Pool }>();
const mailBrokerPools = new Map<string, Pool>();

function microsoftMailPool(config:EnquiryConfiguration){
  const environment = config.environment;
  if ((environment !== "preview" && environment !== "production") ||
    config.staffMail !== (environment === "production" ? "microsoft-production" : "microsoft-staging")) throw new Error("Microsoft mail is inactive");
  let pool = mailBrokerPools.get(environment);
  if(!pool){
    pool=new Pool({...microsoftMailBrokerConnection(config.databaseUrl,process.env.ENQUIRY_DATABASE_CA,environment),
      max:1,connectionTimeoutMillis:5000,idleTimeoutMillis:10_000,query_timeout:25_000});
    pool.on("error",()=>console.error("enquiry_mail_connection_unavailable"));
    mailBrokerPools.set(environment,pool);
  }
  return pool;
}

export function workerAuthorized(request: Request, secret = process.env.CRON_SECRET) {
  if (!secret || secret.length < 32) return false;
  const expected = Buffer.from(`Bearer ${secret}`);
  const actual = Buffer.from(request.headers.get("authorization") ?? "");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

async function storageRuntime(operation: EnquiryOperation, config = enquiryConfiguration(operation)) {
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

/** Production providers are explicit; the historical Preview rehearsal is separate. */
export async function getEnquiryRuntime(): Promise<SubmissionDependencies & { recoveryReady: boolean }> {
  const { config, journal } = await storageRuntime("accept");
  const health = config.hosted ? await journal.health() : undefined;
  if (health && !(config.environment === "production" ? enquiryAcceptanceReady(health)
    : enquiryHealthReady(health, false))) throw new Error("Enquiry worker requires attention");
  return {
    journal,
    routing: { sheets: { environment: getSheetsEnvironment(config.environment) },
      salesforce: config.salesforceProduction ? { environment: "production" } : config.salesforceTest ? { environment: "preview" } : null,
      staffMail: config.staffMail ? { transport: config.staffMail } : null, guestMail: null },
    syntheticOnly: config.syntheticOnly, retentionDays: config.retentionDays, noticeVersion: config.noticeVersion,
    salesforceTest: config.salesforceTest,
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

async function resolveEnquiryContext(enquiry: Enquiry, rawPath: string, locale: "en" | "ja", venueKey?: unknown) {
  const path = rawPath.replace(/^\/(?:en|ja)(?=\/|$)/, "").replace(/\/$/, "") || "/";
  if ((rawPath.startsWith("/ja/") || rawPath === "/ja") !== (locale === "ja")) return undefined;
  const pageUrl = new URL(localizedPath(path, locale), siteOrigin).href;
  if (Object.hasOwn(venueEnquiryPages, path)) {
    if ((enquiry.kind !== "restaurant" && enquiry.kind !== "banquet") || typeof venueKey !== "string" ||
      !/^[a-z0-9-]{1,100}$/.test(venueKey)) return undefined;
    const venuePath = path as keyof typeof venueEnquiryPages;
    const payload = await getCmsPayload();
    const [page, venues] = await Promise.all([
      payload.findGlobal({ slug: pageEditorSlug(venueEnquiryPages[venuePath]), locale: "en", depth: 0, draft: false, overrideAccess: true }),
      payload.find({ collection: "venues", locale: "en", fallbackLocale: false, draft: false, overrideAccess: false,
        depth: 1, limit: 1, where: { key: { equals: venueKey } } }),
    ]);
    const context = resolvePublishedVenueContext(venuePath, enquiry, venueKey, page as unknown as Record<string, unknown>, venues.docs[0]);
    return context ? { pageUrl, ...context } : undefined;
  }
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
  if (config.salesforceTest && reference !== undefined && reference !== config.salesforceTest.reference) {
    throw new Error("Different Salesforce test reference");
  }
  return processEnquiryQueue(store,config.environment,{ reference: config.salesforceTest?.reference ?? reference,
    salesforceTestReference: config.salesforceTest?.reference,
    productionSalesforce: config.salesforceProduction,
    acquireSalesforceToken: config.salesforceProduction ? () => getVerifiedSalesforceToken({ environment: "production" })
      : config.salesforceTest ? getVerifiedSalesforceToken : undefined,
    resendKey: config.staffMail === "resend-staging" ? process.env.ENQUIRY_RESEND_API_KEY : undefined,
    productionMail: config.staffMail === "microsoft-production",
    acquireMicrosoftToken: config.staffMail === "microsoft-staging" || config.staffMail === "microsoft-production"
      ? ()=>getMicrosoftMailBrokerToken(microsoftMailPool(config)) : undefined });
}

export async function runStagingAlertWorker(){
  const config=enquiryConfiguration("dispatch");
  if(!config || config.environment !== "preview")throw new Error("Staging mail is inactive");
  return dispatchMicrosoftStagingAlerts(microsoftMailPool(config));
}

export async function getEnquiryHealth() {
  const { config, journal } = await storageRuntime("dispatch");
  const health = await journal.health();
  return { ready: enquiryHealthReady(health, config.environment === "production"), health };
}

/** Private operator evidence only. Never changes claims or authorizes another create. */
export async function getEnquirySalesforceReconciliation(reference: string) {
  const { config, journal } = await storageRuntime("dispatch");
  if (!config.salesforceProduction || config.environment !== "production") throw new Error("Production Salesforce is inactive");
  const saved = await journal.savedPlan(reference);
  if (!saved) return { status: "not-found", automaticRetryAllowed: false } as const;
  const task = saved.plan.find(task => task.provider === "salesforce");
  if (!task || task.provider !== "salesforce" || !isProductionSalesforceTask(task, reference, saved.plan)) {
    throw new Error("Different Salesforce source");
  }
  const token = await getVerifiedSalesforceToken({ environment: "production" });
  return reconcileSalesforceLead(task.payload, token);
}
