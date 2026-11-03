import assert from "node:assert/strict";
import test from "node:test";
import type { Pool } from "pg";
import { PostgresEnquiryJournal } from "./journal.ts";
import { enquiryPlanFingerprint } from "./delivery.ts";
import type { DeliveryTask } from "./delivery-plan.ts";

test("operator lookup is parameterized, read-only and requires the immutable plan hash", async () => {
  const plan: DeliveryTask[] = [];
  let queries = 0;
  let planHash = enquiryPlanFingerprint(plan);
  const pool = { async query(sql: string, parameters: string[]) {
    queries++;
    assert.match(sql, /^SELECT plan,plan_hash FROM enquiry.requests WHERE reference=\$1$/);
    assert.deepEqual(parameters, ["enq-saved-test"]);
    return { rows: [{ plan, plan_hash: planHash }] };
  } } as unknown as Pool;
  const journal = new PostgresEnquiryJournal(pool);
  assert.deepEqual(await journal.savedPlan("enq-saved-test"), { reference: "enq-saved-test", plan });
  planHash = "changed";
  await assert.rejects(journal.savedPlan("enq-saved-test"), /Altered accepted plan/);
  await assert.rejects(journal.savedPlan("invalid' reference"), /Invalid saved enquiry reference/);
  assert.equal(queries, 2);
  const missing = new PostgresEnquiryJournal({ query: async () => ({ rows: [] }) } as unknown as Pool);
  assert.equal(await missing.savedPlan("enq-missing-test"), undefined);
});
