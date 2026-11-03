import { createHash } from "node:crypto";
import type { DeliveryTask } from "./delivery-plan.ts";
import { verifyGoogleTracker, synchronizeGoogleTrackerTable } from "./google-tracker.ts";
import {
  appendGoogleSheetRow, createSalesforceLead, sendMicrosoftMail, sendResendMail, ProviderRequestError,
  type ProviderRejectionReason,
} from "./provider-clients.ts";

export type DeliveryOutcome =
  | { state: "accepted"; receipt: string; maintenancePending?: boolean }
  | { state: "rejected"; retryable: boolean; retryAfterMs?: number; reason?: ProviderRejectionReason }
  | { state: "unknown" };

export type DeliveryClaim = "claimed" | "accepted" | "blocked";

/**
 * Required durable storage contract; there is deliberately no in-memory production
 * fallback. Persist the immutable plan and enquiry before running this processor.
 * claim must atomically reserve (reference, taskId) and verify its fingerprint.
 * Concurrent, unknown, and stale in-flight attempts must return blocked, never
 * automatically become eligible again. Only a confirmed retryable rejection may
 * be claimed later, after provider backoff. Changed plans must fail closed.
 */
export type DeliveryJournal = {
  /** Must match an already durably accepted, immutable whole plan; missing = error. */
  verifyPlan(reference: string, fingerprint: string): Promise<void>;
  claim(reference: string, taskId: string, fingerprint: string): Promise<DeliveryClaim>;
  record(reference: string, taskId: string, outcome: DeliveryOutcome): Promise<void>;
  recordMaintenance?(reference: string, taskId: string, pending: boolean): Promise<void>;
};

/**
 * Runs only explicitly supplied destinations. Does not accept public submissions,
 * acquire tokens, schedule retries, or claim inbox delivery from a Graph receipt.
 */
export async function deliverEnquiry(
  reference: string,
  tasks: DeliveryTask[],
  journal: DeliveryJournal,
  tokens: Partial<Record<DeliveryTask["provider"], string>>,
  http: typeof fetch = fetch,
) {
  if (!/^[a-zA-Z0-9_-]{8,100}$/.test(reference) || !tasks.length ||
    new Set(tasks.map((task) => task.id)).size !== tasks.length) {
    throw new Error("Invalid enquiry delivery plan");
  }
  await journal.verifyPlan(reference, enquiryPlanFingerprint(tasks));
  const results: { taskId: string; state: DeliveryOutcome["state"] | "blocked"; maintenancePending?: boolean; reason?: ProviderRejectionReason }[] = [];
  for (const task of tasks) {
    // Authentication can fail independently; leave this task pending without
    // preventing other explicitly accepted destinations from progressing.
    if (!tokens[task.provider]?.trim()) {
      results.push({ taskId: task.id, state: "blocked" });
      continue;
    }
    const fingerprint = createHash("sha256").update(JSON.stringify(task)).digest("hex");
    const claim = await journal.claim(reference, task.id, fingerprint);
    if (claim !== "claimed") {
      // Accepted appends stay accepted even when a table update needs recovery.
      let maintenancePending: boolean | undefined;
      if (claim === "accepted" && task.provider === "sheets") {
        try {
          await synchronizeGoogleTrackerTable(task.payload, tokens.sheets!, http);
          maintenancePending = false;
        } catch { maintenancePending = true; }
        await journal.recordMaintenance?.(reference, task.id, maintenancePending);
      }
      results.push({ taskId: task.id, state: claim, ...(maintenancePending === undefined ? {} : { maintenancePending }) });
      continue;
    }
    let outcome: DeliveryOutcome;
    try {
      const accessToken = tokens[task.provider]!;
      switch (task.provider) {
        case "sheets": {
          await verifyGoogleTracker(task.payload, accessToken, http);
          const result = await appendGoogleSheetRow({ ...task.payload, accessToken }, http);
          outcome = { state: "accepted", receipt: result.updatedRange };
          try {
            await synchronizeGoogleTrackerTable(task.payload, accessToken, http);
          } catch { outcome.maintenancePending = true; }
          break;
        }
        case "salesforce": {
          const result = await createSalesforceLead({ draft: task.payload, accessToken }, http);
          outcome = { state: "accepted", receipt: result.leadId };
          break;
        }
        case "mail":
          await sendMicrosoftMail({ ...task.payload, accessToken }, http);
          outcome = { state: "accepted", receipt: "graph-accepted" };
          break;
        case "resend": {
          const result = await sendResendMail({ ...task.payload, apiKey: accessToken,
            idempotencyKey: `ahuja-enquiry/${reference}/${task.id}` }, http);
          outcome = { state: "accepted", receipt: result.emailId };
          break;
        }
      }
    } catch (error) {
      outcome = error instanceof ProviderRequestError && error.outcome === "rejected"
        ? { state: "rejected", retryable: error.retryable, retryAfterMs: error.retryAfterMs, ...(error.reason ? { reason: error.reason } : {}) }
        : { state: "unknown" };
    }
    // If this fails, stop. The durable in-flight claim must continue to block a
    // retry even if the provider completed its write before the storage outage.
    await journal.record(reference, task.id, outcome);
    results.push({ taskId: task.id, state: outcome.state,
      ...(outcome.state === "rejected" && outcome.reason ? { reason: outcome.reason } : {}),
      ...(outcome.state === "accepted" && outcome.maintenancePending ? { maintenancePending: true } : {}) });
  }
  return {
    complete: results.every((result) => result.state === "accepted" && !result.maintenancePending),
    results,
  };
}

/** Store alongside the immutable plan at durable acceptance, before dispatch. */
export function enquiryPlanFingerprint(tasks: DeliveryTask[]) {
  return createHash("sha256").update(JSON.stringify(tasks)).digest("hex");
}
