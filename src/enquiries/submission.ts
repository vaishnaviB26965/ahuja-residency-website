import { createHash, randomUUID } from "node:crypto";
import { validateEnquiry, type Enquiry } from "./enquiry.ts";
import { buildEnquiryDeliveryPlan, type DeliveryContext, type EnquiryRouting } from "./delivery-plan.ts";
import { EnquiryConflict, EnquiryRateLimit, type PostgresEnquiryJournal } from "./journal.ts";
import { readCampaignParameters } from "../campaign-parameters.ts";
import { isSalesforceWebsiteTestEnquiry, type SalesforceWebsiteTest } from "./salesforce-website-test.ts";

export type SubmissionDependencies = {
  journal: Pick<PostgresEnquiryJournal, "accept">;
  routing: EnquiryRouting;
  syntheticOnly: boolean;
  retentionDays: number;
  noticeVersion: string;
  salesforceTest?: SalesforceWebsiteTest;
  scheduleDelivery(reference: string): void;
  resolveContext(enquiry: Enquiry, path: string, locale: "en" | "ja", venueKey?: unknown): Promise<(Pick<DeliveryContext, "pageUrl" | "propertyId" | "propertyName" | "venueId" | "venueName"> & { canonicalLocation?: string }) | undefined>;
};

export function enquiryResponse(body: object, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}

/** Commit before receipt and immediate delivery; the recovery worker uses the same claims. */
export async function acceptEnquiryRequest(request: Request, deps: SubmissionDependencies) {
  if (request.headers.get("origin") !== new URL(request.url).origin ||
    !/^application\/json(?:;|$)/i.test(request.headers.get("content-type") ?? "")) {
    return enquiryResponse({ error: "invalid-request" }, 400);
  }
  const key = request.headers.get("idempotency-key") ?? "";
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(key)) {
    return enquiryResponse({ error: "invalid-request" }, 400);
  }
  let raw: Record<string, unknown>;
  try {
    // Bound the stream, including requests without a Content-Length header.
    const reader = request.body?.getReader();
    if (!reader) throw new Error("Missing body");
    const chunks: Uint8Array[] = [];
    let size = 0;
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 16_384) { await reader.cancel(); return enquiryResponse({ error: "too-large" }, 413); }
        chunks.push(value);
      }
    } finally { reader.releaseLock(); }
    raw = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Invalid body");
  } catch { return enquiryResponse({ error: "invalid-request" }, 400); }
  const parsed = validateEnquiry(raw.enquiry);
  if (!parsed.ok) return enquiryResponse({ error: "invalid-fields", fields: parsed.fields }, 422);
  if (raw.noticeVersion !== deps.noticeVersion) return enquiryResponse({ error: "notice-changed" }, 409);
  if ((deps.syntheticOnly && raw.noticeAcknowledged !== true) || (raw.locale !== "en" && raw.locale !== "ja") ||
    typeof raw.path !== "string" || raw.path.length > 300 || !/^\/[a-zA-Z0-9/-]*$/.test(raw.path)) {
    return enquiryResponse({ error: "invalid-fields", fields: ["notice"] }, 422);
  }
  if (deps.syntheticOnly && (!parsed.value.email.endsWith("@example.invalid") || !parsed.value.fullName.startsWith("TEST "))) {
    return enquiryResponse({ error: "synthetic-only" }, 422);
  }
  if (deps.salesforceTest && (!deps.syntheticOnly || Date.now() >= deps.salesforceTest.expiresAt ||
    raw.locale !== "en" || raw.path !== "/contact-us/" || raw.attributionConsent === true ||
    !isSalesforceWebsiteTestEnquiry(parsed.value))) {
    return enquiryResponse({ error: "synthetic-only" }, 422);
  }
  const resolved = await deps.resolveContext(parsed.value, raw.path, raw.locale, raw.venueKey);
  if (!resolved) return enquiryResponse({ error: "invalid-fields", fields: ["context"] }, 422);
  const { canonicalLocation, ...context } = resolved;
  const enquiry = parsed.value.kind === "banquet" && canonicalLocation
    ? { ...parsed.value, location: canonicalLocation } : parsed.value;
  if (!validateEnquiry(enquiry).ok) return enquiryResponse({ error: "invalid-fields", fields: ["context"] }, 422);
  const campaign = raw.attributionConsent === true && raw.campaign && typeof raw.campaign === "object" && !Array.isArray(raw.campaign)
    ? readCampaignParameters(new URLSearchParams(Object.entries(raw.campaign).filter((entry): entry is [string, string] => typeof entry[1] === "string"))) : {};
  const payloadHash = createHash("sha256").update(JSON.stringify({ enquiry, context, locale: raw.locale, campaign,
    notice: deps.noticeVersion })).digest("hex");
  const now = new Date();
  const reference = deps.salesforceTest?.reference ?? `enq-${randomUUID()}`;
  const plan = buildEnquiryDeliveryPlan(enquiry, { ...context, reference, submittedAt: now,
    ...(deps.syntheticOnly ? { noticeAcknowledgedAt: now, privacyNoticeVersion: deps.noticeVersion } : {}),
    locale: raw.locale, campaign }, deps.routing);
  try {
    // One fixed durable key across browsers/refreshes; changed details cannot create a second test.
    const accepted = await deps.journal.accept({ key: deps.salesforceTest?.key ?? key, reference, payloadHash, plan, retentionDays: deps.retentionDays });
    try { deps.scheduleDelivery(accepted.reference); }
    catch {
      // A scheduling failure cannot undo committed acceptance. Recovery keeps the same reference.
      console.error("enquiry_immediate_delivery_not_scheduled", { reference: accepted.reference });
    }
    return enquiryResponse({ received: true, reference: accepted.reference }, 202);
  } catch (error) {
    if (error instanceof EnquiryConflict) return enquiryResponse({ error: "changed-enquiry" }, 409);
    if (error instanceof EnquiryRateLimit) return enquiryResponse({ error: "rate-limited" }, 429);
    // Never include provider/database errors or guest payloads in response/logs.
    console.error("enquiry_acceptance_unavailable");
    return enquiryResponse({ error: "unavailable" }, 503);
  }
}
