import { createHash } from "node:crypto";
import type { DeliveryTask } from "./delivery-plan.ts";
import {
  appendGoogleSheetRow, createSalesforceLead, sendMicrosoftMail, ProviderRequestError,
} from "./provider-clients.ts";

export type DeliveryOutcome =
  | { state: "accepted"; receipt: string }
  | { state: "rejected"; retryable: boolean; retryAfterMs?: number }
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
  // Missing access must not result in a partly sent plan.
  for (const task of tasks) {
    if (!tokens[task.provider]?.trim()) throw new Error("Enquiry provider access is missing");
  }
  await journal.verifyPlan(reference, enquiryPlanFingerprint(tasks));
  const results: { taskId: string; state: DeliveryOutcome["state"] | "blocked" }[] = [];
  for (const task of tasks) {
    const fingerprint = createHash("sha256").update(JSON.stringify(task)).digest("hex");
    const claim = await journal.claim(reference, task.id, fingerprint);
    if (claim !== "claimed") {
      results.push({ taskId: task.id, state: claim });
      continue;
    }
    let outcome: DeliveryOutcome;
    try {
      const accessToken = tokens[task.provider]!;
      switch (task.provider) {
        case "sheets": {
          const result = await appendGoogleSheetRow({ ...task.payload, accessToken }, http);
          outcome = { state: "accepted", receipt: result.updatedRange };
          break;
        }
        case "salesforce": {
          const result = await createSalesforceLead({ ...task.payload, accessToken }, http);
          outcome = { state: "accepted", receipt: result.leadId };
          break;
        }
        case "mail":
          await sendMicrosoftMail({ ...task.payload, accessToken }, http);
          outcome = { state: "accepted", receipt: "graph-accepted" };
          break;
      }
    } catch (error) {
      outcome = error instanceof ProviderRequestError && error.outcome === "rejected"
        ? { state: "rejected", retryable: error.retryable, retryAfterMs: error.retryAfterMs }
        : { state: "unknown" };
    }
    // If this fails, stop. The durable in-flight claim must continue to block a
    // retry even if the provider completed its write before the storage outage.
    await journal.record(reference, task.id, outcome);
    results.push({ taskId: task.id, state: outcome.state });
  }
  return {
    complete: results.every((result) => result.state === "accepted"),
    results,
  };
}

/** Store alongside the immutable plan at durable acceptance, before dispatch. */
export function enquiryPlanFingerprint(tasks: DeliveryTask[]) {
  return createHash("sha256").update(JSON.stringify(tasks)).digest("hex");
}
