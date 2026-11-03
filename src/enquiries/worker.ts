import type { PostgresEnquiryJournal } from "./journal.ts";
import { getGoogleSheetsAccessToken,type SheetsEnvironment } from "./google-identity.ts";
import { deliverEnquiry } from "./delivery.ts";
import { getTrackerDestination, trackerMatchesEnvironment } from "./tracker-destinations.ts";
import { enquiryHealthReady } from "./health.ts";
import { verifyGoogleTracker } from "./google-tracker.ts";
import { TRACKER_FORMS, type TrackerKind } from "./tracker-schema.ts";
import { isStagingStaffMail } from "./staging-mail.ts";
import { isProductionStaffMail } from "./production-mail.ts";
import { isSalesforceWebsiteTestTask } from "./salesforce-website-test.ts";
import { isProductionSalesforceTask } from "./production-salesforce.ts";

/** Same claims for immediate delivery and recovery. Immediate work targets one saved reference. */
export async function processEnquiryQueue(
  store: Pick<PostgresEnquiryJournal,"processBatch"|"recordWorkerHeartbeat"|"health">,
  environment: SheetsEnvironment,
  { reference, resendKey, acquireMicrosoftToken, productionMail = false, productionSalesforce = false, salesforceTestReference, acquireSalesforceToken,
    acquireToken = getGoogleSheetsAccessToken, verifyTracker = verifyGoogleTracker, http = fetch }: {
    reference?: string;
    resendKey?: string;
    acquireMicrosoftToken?: () => Promise<string>;
    productionMail?: boolean;
    productionSalesforce?: boolean;
    salesforceTestReference?: string;
    acquireSalesforceToken?: () => Promise<string>;
    acquireToken?: typeof getGoogleSheetsAccessToken;
    verifyTracker?: typeof verifyGoogleTracker;
    http?: typeof fetch;
  } = {},
) {
  if (reference !== undefined && !/^[a-zA-Z0-9_-]{8,100}$/.test(reference)) throw new Error("Invalid saved enquiry reference");
  if (productionSalesforce && (environment !== "production" || !acquireSalesforceToken || !productionMail ||
    !acquireMicrosoftToken || salesforceTestReference !== undefined || resendKey !== undefined)) {
    throw new Error("Production Salesforce authorization and staff mail required");
  }
  if (!productionSalesforce && (salesforceTestReference !== undefined || acquireSalesforceToken) &&
    (environment !== "preview" || !salesforceTestReference || reference !== salesforceTestReference ||
      !acquireSalesforceToken || resendKey !== undefined || acquireMicrosoftToken || productionMail)) {
    throw new Error("Salesforce test requires one Preview reference without application mail");
  }
  if (resendKey !== undefined && (environment !== "preview" || !/^re_[A-Za-z0-9_-]{15,}$/.test(resendKey))) {
    throw new Error("Resend mail is restricted to synthetic Preview");
  }
  if (productionMail && (environment !== "production" || !acquireMicrosoftToken)) throw new Error("Production mail authorization required");
  if (acquireMicrosoftToken && (environment !== (productionMail ? "production" : "preview") || resendKey !== undefined)) {
    throw new Error("Microsoft mail is restricted to synthetic Preview");
  }
  const token = await acquireToken(environment);
  // Recovery health covers every approved destination, even when the queue is empty.
  // Immediate delivery already checks its own destination and remains focused on one enquiry.
  if (reference === undefined) await Promise.all((Object.keys(TRACKER_FORMS) as TrackerKind[]).map(
    (kind) => verifyTracker(getTrackerDestination(environment, kind), token, http),
  ));
  const started = Date.now();
  let processed = 0;
  let incomplete = false;
  do {
    const batch = await store.processBatch(async ({ reference,plan },journal) => {
      if (plan.some((task) => task.provider === "sheets"
        ? !trackerMatchesEnvironment(task.payload, environment)
        : task.provider === "salesforce"
          ? productionSalesforce ? !isProductionSalesforceTask(task, reference, plan)
            : !salesforceTestReference || !isSalesforceWebsiteTestTask(task, salesforceTestReference)
        : !(productionMail && acquireMicrosoftToken && isProductionStaffMail(task, reference, plan)) &&
          !(environment === "preview" && (task.provider === "resend"
          ? resendKey && isStagingStaffMail(task, reference)
          : acquireMicrosoftToken && isStagingStaffMail(task, reference,"mail"))))) {
        throw new Error("Enquiry plan does not match the approved environment");
      }
      let microsoftToken: string | undefined;
      let salesforceToken: string | undefined;
      if (plan.some(task => task.provider === "salesforce")) {
        if ((!productionSalesforce && reference !== salesforceTestReference) || plan.length !== (productionSalesforce ? 3 : 2) ||
          plan.filter(task => task.provider === "salesforce").length !== 1 || plan.filter(task => task.provider === "sheets").length !== 1) {
          throw new Error("Salesforce plan does not match the approved enquiry");
        }
        try { salesforceToken = await acquireSalesforceToken!(); }
        catch { console.error("enquiry_salesforce_authorization_pending", { reference }); }
      }
      if (acquireMicrosoftToken && plan.some(task=>task.provider === "mail")) {
        try { microsoftToken = await acquireMicrosoftToken(); }
        catch { console.error("enquiry_mail_authorization_pending",{reference}); }
      }
      const result = await deliverEnquiry(reference,plan,journal,{sheets:token,salesforce:salesforceToken,resend:resendKey,mail:microsoftToken},http);
      if(!result.complete) {
        incomplete=true;
        // Only task states and allowlisted provider codes; never provider messages/bodies.
        console.error("enquiry_delivery_pending",{reference,results:result.results});
      }
    }, reference);
    processed+=batch.processed;
    if(reference !== undefined || batch.processed<2 || incomplete) break;
  } while(processed<20 && Date.now()-started<30_000);
  // A successful submit must not disguise a stopped recovery schedule.
  if (reference === undefined) await store.recordWorkerHeartbeat();
  const health = await store.health();
  return {processed,ready:enquiryHealthReady(health, environment === "production"),health};
}
