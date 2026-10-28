import type { Enquiry } from "./enquiry.ts";
import type { DeliveryTask } from "./delivery-plan.ts";
import { assertSalesforceLeadDraft } from "./salesforce-mapping.ts";
import { GOOGLE_SHEETS_PROJECT } from "./google-identity.ts";

export const SALESFORCE_WEBSITE_TEST = {
  fullName: "TEST Website Salesforce Enquiry",
  email: "website-salesforce@example.invalid",
  marker: "TEST ENQUIRY — NO ACTION REQUIRED",
} as const;

export type SalesforceWebsiteTest = { key: string; reference: string; expiresAt: number };

/** A deployment-only, one-enquiry rehearsal. Never a general CRM activation flag. */
export function salesforceWebsiteTestConfiguration(env: Readonly<Record<string, string | undefined>>, now = Date.now()): SalesforceWebsiteTest | undefined {
  const key = env.ENQUIRY_SALESFORCE_TEST_ID;
  const until = env.ENQUIRY_SALESFORCE_TEST_UNTIL;
  if (!key && !until) return undefined;
  const expiresAt = Date.parse(until ?? "");
  if (env.VERCEL !== "1" || env.VERCEL_ENV !== "preview" ||
    env.VERCEL_PROJECT_ID !== GOOGLE_SHEETS_PROJECT.vercelProjectId || env.ENQUIRY_STAFF_MAIL_MODE ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(key ?? "") ||
    !Number.isFinite(expiresAt) || expiresAt <= now || expiresAt > now + 60 * 60_000) {
    throw new Error("Salesforce website test requires a bounded, mail-free Preview");
  }
  return { key: key!, reference: `enq-${key}`, expiresAt };
}

export function isSalesforceWebsiteTestEnquiry(enquiry: Enquiry) {
  return enquiry.kind === "contact" && enquiry.service === "others" &&
    enquiry.fullName === SALESFORCE_WEBSITE_TEST.fullName && enquiry.email === SALESFORCE_WEBSITE_TEST.email &&
    enquiry.phone === "0000000000" && enquiry.query.startsWith(SALESFORCE_WEBSITE_TEST.marker);
}

/** Recheck the saved immutable payload before requesting any write credential. */
export function isSalesforceWebsiteTestTask(task: DeliveryTask, reference: string) {
  if (task.provider !== "salesforce" || task.id !== "salesforce-lead" || task.payload.reference !== reference) return false;
  try {
    assertSalesforceLeadDraft(task.payload);
    const description = String(task.payload.fields.Description);
    const source = JSON.parse(description.slice(description.indexOf("{")));
    return isSalesforceWebsiteTestEnquiry(source.enquiry);
  } catch { return false; }
}
