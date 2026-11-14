import assert from "node:assert/strict";
import test from "node:test";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { Pool } from "pg";
import { PostgresEnquiryJournal } from "./journal.ts";
import { buildEnquiryDeliveryPlan } from "./delivery-plan.ts";
import { acceptEnquiryRequest, type SubmissionDependencies } from "./submission.ts";
import { enquiryAcceptanceReady, enquiryHealthReady } from "./health.ts";

const database = process.env.ENQUIRY_TEST_DATABASE_URL;

test("held staff mail cannot replay or block a new durable enquiry after Sheet and CRM confirmation", { skip: !database }, async () => {
  const url = new URL(database!);
  assert.ok(["localhost", "127.0.0.1"].includes(url.hostname) && url.pathname.endsWith("_enquiry_rehearsal"));
  const admin = new Pool({ connectionString: url.href, max: 1 });
  const name = `mail_${randomBytes(6).toString("hex")}_enquiry_rehearsal`;
  await admin.query(`CREATE DATABASE ${name}`);
  url.pathname = name;
  const pool = new Pool({ connectionString: url.href, max: 3 });
  try {
    await pool.query(await readFile(new URL("./journal.sql", import.meta.url), "utf8"));
    const store = new PostgresEnquiryJournal(pool);
    const routing: SubmissionDependencies["routing"] = { sheets: { environment: "production" },
      salesforce: { environment: "production" }, staffMail: { transport: "microsoft-production" }, guestMail: null };
    const enquiry = { kind: "contact", fullName: "TEST Mail Hold", email: "hold@example.invalid",
      phone: "00123456789", service: "hotels", query: "Offline regression only" };
    const reference = `enq-${randomUUID()}`;
    const plan = buildEnquiryDeliveryPlan(enquiry, { reference, submittedAt: new Date(),
      pageUrl: "https://example.invalid/contact-us/", locale: "en", campaign: {} }, routing);
    await store.accept({ key: randomUUID(), reference, payloadHash: "synthetic", plan, retentionDays: 1 });
    const journal = store.deliveryJournal();
    for (const task of plan) {
      assert.equal(await journal.claim(reference, task.id, createHash("sha256").update(JSON.stringify(task)).digest("hex")), "claimed");
      await journal.record(reference, task.id, task.provider === "mail" ? { state: "unknown" }
        : { state: "accepted", receipt: `synthetic-${task.provider}-receipt` });
    }
    await pool.query("UPDATE enquiry.requests SET created_at=now()-interval '10 minutes' WHERE reference=$1", [reference]);
    await store.recordWorkerHeartbeat();
    const health = await store.health();
    assert.equal(health.heldStaffMail, 1);
    assert.equal(health.overdueHeldStaffMail, 1);
    assert.equal(enquiryAcceptanceReady(health), true);
    assert.equal(enquiryHealthReady(health), false);
    const before = (await pool.query("SELECT * FROM enquiry.tasks WHERE reference=$1 ORDER BY task_id", [reference])).rows;
    const mail = plan.find(task => task.id === "staff-email")!;
    assert.equal(await journal.claim(reference, mail.id, createHash("sha256").update(JSON.stringify(mail)).digest("hex")), "blocked");

    const scheduled: string[] = [];
    const deps: SubmissionDependencies = { journal: store, routing, syntheticOnly: false, retentionDays: 1,
      noticeVersion: "sheets-enquiry-v1", async resolveContext() { return { pageUrl: "https://example.invalid/contact-us/" }; },
      scheduleDelivery(saved) { scheduled.push(saved); } };
    const key = randomUUID();
    const request = () => new Request("https://example.invalid/api/enquiries/", { method: "POST",
      headers: { origin: "https://example.invalid", "content-type": "application/json", "idempotency-key": key },
      body: JSON.stringify({ enquiry, path: "/contact-us/", locale: "en", noticeVersion: deps.noticeVersion }) });
    const response = await acceptEnquiryRequest(request(), deps);
    assert.equal(response.status, 202);
    const receipt = await response.json();
    assert.notEqual(receipt.reference, reference);
    const repeated = await acceptEnquiryRequest(request(), deps);
    assert.deepEqual(await repeated.json(), receipt, "Retry must retain the same durable receipt");
    assert.deepEqual(scheduled, [receipt.reference, receipt.reference]);
    const processed: string[] = [];
    await store.processBatch(async (accepted, delivery) => {
      processed.push(accepted.reference);
      for (const task of accepted.plan) {
        assert.equal(await delivery.claim(accepted.reference, task.id, createHash("sha256").update(JSON.stringify(task)).digest("hex")), "claimed");
        await delivery.record(accepted.reference, task.id, { state: "accepted", receipt: "synthetic-confirmation" });
      }
    });
    assert.deepEqual(processed, [receipt.reference], "Held mail must not starve or join the new work batch");
    assert.deepEqual((await pool.query("SELECT * FROM enquiry.tasks WHERE reference=$1 ORDER BY task_id", [reference])).rows, before);

    for (const mutation of ["state='unknown'", "receipt=NULL", "maintenance_pending=true"]) {
      await pool.query(`UPDATE enquiry.tasks SET ${mutation} WHERE reference=$1 AND task_id='salesforce-lead'`, [reference]);
      assert.equal((await store.health()).heldStaffMail, 0);
      assert.equal(enquiryAcceptanceReady(await store.health()), false, "Unconfirmed tracker/CRM work remains blocking");
      await pool.query("UPDATE enquiry.tasks SET state='accepted',receipt='synthetic-salesforce-receipt',maintenance_pending=false WHERE reference=$1 AND task_id='salesforce-lead'", [reference]);
    }
    const altered = plan.map(task => task.provider === "mail"
      ? { ...task, payload: { ...task.payload, subject: "Altered saved notification" } } : task);
    await pool.query("UPDATE enquiry.requests SET plan=$2 WHERE reference=$1", [reference, JSON.stringify(altered)]);
    assert.equal(enquiryAcceptanceReady(await store.health()), false, "An altered immutable plan must fail closed");
    await pool.query("UPDATE enquiry.requests SET plan=$2 WHERE reference=$1", [reference, JSON.stringify(plan)]);
    await pool.query("UPDATE enquiry.tasks SET state='in_flight',claimed_at=now()-interval '10 minutes' WHERE reference=$1 AND task_id='staff-email'", [reference]);
    assert.equal(enquiryAcceptanceReady(await store.health()), false, "An interrupted send is not this exception");
  } finally {
    await pool.end();
    await admin.query(`DROP DATABASE ${name}`);
    await admin.end();
  }
});
