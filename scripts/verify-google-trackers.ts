import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { ExternalAccountClient } from "google-auth-library";
import { getGoogleSheetsAccessToken, googleSheetsCredentialOptions } from "../src/enquiries/google-identity.ts";
import { getTrackerDestination } from "../src/enquiries/tracker-destinations.ts";
import { TRACKER_FORMS, type TrackerKind } from "../src/enquiries/tracker-schema.ts";
import { verifyGoogleTracker, synchronizeGoogleTrackerTable } from "../src/enquiries/google-tracker.ts";
import { buildEnquiryDeliveryPlan } from "../src/enquiries/delivery-plan.ts";
import { appendGoogleSheetRow } from "../src/enquiries/provider-clients.ts";

/** Manual integration check. Always TEST; never starts public acceptance or mail/CRM. */
async function main() {
  const args = process.argv.slice(2);
  if (args.some((arg) => arg !== "--append-test")) throw new Error("Unsupported verification option");
  const accessToken = await getGoogleSheetsAccessToken("development");
  const kinds = Object.keys(TRACKER_FORMS) as TrackerKind[];
  for (const kind of kinds) await verifyGoogleTracker(getTrackerDestination("development", kind), accessToken);
  console.log("Verified all eight TEST tracker schemas.");

  // Test identity must have no access to any of the four production files.
  const productionIds = new Set(kinds.map((kind) => getTrackerDestination("production", kind).spreadsheetId));
  for (const id of productionIds) {
    const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${id}?fields=spreadsheetId`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15_000),
    });
    assert.ok(response.status === 403 || response.status === 404, "TEST identity must be denied production access");
  }
  console.log("Verified TEST identity is denied all four production files.");
  const development = googleSheetsCredentialOptions("development");
  const production = googleSheetsCredentialOptions("production");
  try {
    await ExternalAccountClient.fromJSON({
      ...development, service_account_impersonation_url: production.service_account_impersonation_url,
    })!.getAccessToken();
    throw new Error("Development must not impersonate the production service account");
  } catch (error) {
    const response = (error as { response?: { status?: number; data?: { error?: { details?: { reason?: string }[] } } } }).response;
    assert.equal(response?.status, 403, "Expected a real Google permission denial");
    assert.ok(response?.data?.error?.details?.some((detail) => detail.reason === "IAM_PERMISSION_DENIED"));
  }
  console.log("Verified Development cannot impersonate the production identity.");
  if (!args.includes("--append-test")) return;

  const now = new Date();
  const reference = `test-app-${randomUUID()}`;
  const [task] = buildEnquiryDeliveryPlan({
    kind: "contact", fullName: "=SYNTHETIC APP VERIFICATION", email: "synthetic@example.invalid",
    phone: "00123456789", service: "hotels", query: "Synthetic connection test; no follow-up required.",
  }, {
    reference, submittedAt: now, noticeAcknowledgedAt: now, privacyNoticeVersion: "synthetic-test-only",
    pageUrl: "https://example.invalid/contact-us/", locale: "en", campaign: { utm_source: "synthetic-app-test" },
  }, { sheets: { environment: "development" }, salesforce: null, staffMail: null, guestMail: null });
  if (task.provider !== "sheets") throw new Error("Expected a TEST tracker task");
  // No automatic retry of this append. An unknown result needs reconciliation.
  console.log(JSON.stringify({ reference, spreadsheetId: task.payload.spreadsheetId, appendAttemptStarting: true }));
  const receipt = await appendGoogleSheetRow({ ...task.payload, accessToken });
  console.log(JSON.stringify({ reference, updatedRange: receipt.updatedRange, appendAccepted: true }));
  try {
    await synchronizeGoogleTrackerTable(task.payload, accessToken);
  } catch { throw new Error("Append accepted; table maintenance pending. Do not repeat the append."); }
  const coverage = await verifyGoogleTracker(task.payload, accessToken);
  const appendedRow = Number(receipt.updatedRange.match(/(\d+)$/)?.[1]);
  assert.ok(appendedRow > 1 && coverage.range.endRowIndex >= appendedRow, "Native table must cover the accepted row");

  const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${task.payload.spreadsheetId}/values/${encodeURIComponent(receipt.updatedRange)}`);
  url.searchParams.set("valueRenderOption", "UNFORMATTED_VALUE");
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error("Append accepted; readback pending. Do not repeat the append.");
  const data = await response.json();
  // Values API trims trailing empty cells. Every nonempty source/staff cell must match.
  assert.deepEqual(data.values?.[0], task.payload.values.slice(0, 26));
  console.log("Verified app append, literal formula-looking text, leading-zero phone, ISO timestamps and table coverage.");
}

main().catch(() => {
  // Provider/auth errors can contain credentials or response bodies.
  console.error("Google tracker verification did not complete. Review setup or the last accepted receipt; never retry an uncertain append automatically.");
  process.exitCode = 1;
});
