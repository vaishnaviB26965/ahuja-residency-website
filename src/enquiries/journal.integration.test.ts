import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID, createHash } from "node:crypto";
import { Pool } from "pg";
import { PostgresEnquiryJournal, EnquiryConflict } from "./journal.ts";
import { buildEnquiryDeliveryPlan } from "./delivery-plan.ts";
import { deliverEnquiry } from "./delivery.ts";

const database = process.env.ENQUIRY_TEST_DATABASE_URL;

test("durable Salesforce claims prevent replay after success, timeout, duplicate rejection or receipt outage", { skip: !database }, async () => {
  const url = new URL(database!);
  assert.ok(["localhost", "127.0.0.1"].includes(url.hostname) && url.pathname.endsWith("_enquiry_rehearsal"));
  const pool = new Pool({ connectionString: database, max: 5 });
  const references: string[] = [];
  try {
    for (const mode of ["accepted", "timeout", "duplicate", "receipt-outage"] as const) {
      const reference = `enq-${randomUUID()}`; references.push(reference);
      const now = new Date();
      const plan = buildEnquiryDeliveryPlan({ kind: "contact", fullName: "TEST CRM Journal", email: "synthetic@example.invalid",
        phone: "00123456789", service: "hotels", query: "Synthetic only" }, {
        reference, submittedAt: now, noticeAcknowledgedAt: now, privacyNoticeVersion: "synthetic-only",
        pageUrl: "https://example.invalid/contact-us/", locale: "en", campaign: {},
      }, { sheets: null, salesforce: { environment: "preview" }, staffMail: null, guestMail: null });
      const store = new PostgresEnquiryJournal(pool);
      await store.accept({ key: randomUUID(), reference, payloadHash: "synthetic", plan, retentionDays: 1 });
      let calls = 0;
      const http = (async (_url, init) => {
        calls++; assert.equal(init?.method, "POST");
        if (mode === "timeout") throw new Error("Synthetic timeout after a possibly accepted create");
        if (mode === "duplicate") return Response.json([{ errorCode: "DUPLICATES_DETECTED", message: "Private details" }], { status: 400 });
        return Response.json({ success: true, id: "00Q000000000001AAA" }, { status: 201 });
      }) as typeof fetch;
      const journal = store.deliveryJournal();
      const active = mode === "receipt-outage" ? { ...journal, async record() { throw new Error("Synthetic storage outage"); } } : journal;
      const attempts = await Promise.allSettled([1, 2].map(() => deliverEnquiry(reference, plan, active, { salesforce: "synthetic" }, http)));
      assert.equal(attempts.filter(attempt => attempt.status === "rejected").length, mode === "receipt-outage" ? 1 : 0);
      await deliverEnquiry(reference, plan, new PostgresEnquiryJournal(pool).deliveryJournal(), { salesforce: "synthetic" }, http);
      assert.equal(calls, 1, `${mode} must not cause another provider create`);
      const state = (await pool.query("SELECT state,retryable,receipt FROM enquiry.tasks WHERE reference=$1", [reference])).rows[0];
      assert.equal(state.state, { accepted: "accepted", timeout: "unknown", duplicate: "rejected", "receipt-outage": "in_flight" }[mode]);
      assert.equal(state.retryable, false);
      assert.equal(state.receipt, mode === "accepted" ? "00Q000000000001AAA" : null);
    }
  } finally {
    await pool.query("DELETE FROM enquiry.requests WHERE reference=ANY($1::text[])", [references]);
    await pool.end();
  }
});
test("PostgreSQL acceptance survives restart, duplicate races and interrupted delivery", { skip: !database }, async () => {
  const url = new URL(database!);
  assert.ok(["localhost", "127.0.0.1"].includes(url.hostname) && url.pathname.endsWith("_enquiry_rehearsal"), "Use the isolated local rehearsal database only");
  const pool = new Pool({ connectionString: database, max: 5 });
  const now = new Date();
  const reference = `test-journal-${randomUUID()}`;
  const plan = buildEnquiryDeliveryPlan({ kind: "contact", fullName: "TEST Journal", email: "synthetic@example.invalid",
    phone: "00123456789", service: "hotels", query: "Synthetic" }, {
    reference, submittedAt: now, noticeAcknowledgedAt: now, privacyNoticeVersion: "synthetic-test-only",
    pageUrl: "https://ahujaresidences.com/contact-us/", locale: "en", campaign: {},
  }, { sheets: { environment: "development" }, salesforce: null, staffMail: null, guestMail: null });
  const input = { key: randomUUID(), reference, payloadHash: "synthetic-payload", plan, retentionDays: 1 };
  try {
    const store = new PostgresEnquiryJournal(pool);
    const race = await Promise.all(Array.from({ length: 5 }, () => store.accept(input)));
    assert.ok(race.every((result) => result.reference === reference));
    assert.equal((await pool.query("SELECT count(*)::int AS count FROM enquiry.tasks WHERE reference=$1", [reference])).rows[0].count, 1);
    await assert.rejects(store.accept({ ...input, payloadHash: "changed" }), EnquiryConflict);
    const restarted = new PostgresEnquiryJournal(pool);
    assert.equal((await restarted.accept(input)).reference, reference);
    const task = plan[0];
    const fingerprint = createHash("sha256").update(JSON.stringify(task)).digest("hex");
    const journal = restarted.deliveryJournal();
    const claims = await Promise.all([journal.claim(reference, task.id, fingerprint), journal.claim(reference, task.id, fingerprint)]);
    assert.deepEqual(claims.sort(), ["blocked", "claimed"]);
    // Restart must not turn an interrupted in-flight append into another attempt.
    assert.equal(await new PostgresEnquiryJournal(pool).deliveryJournal().claim(reference, task.id, fingerprint), "blocked");
    await journal.record(reference, task.id, { state: "accepted", receipt: "synthetic-receipt", maintenancePending: true });
    let calls = 0;
    let releaseWorker!: () => void;
    let workerStarted!: () => void;
    const gate = new Promise<void>((resolve) => { releaseWorker = resolve; });
    const started = new Promise<void>((resolve) => { workerStarted = resolve; });
    const runningWorker = restarted.processBatch(async (accepted, workerJournal) => {
      if (accepted.reference !== reference) return;
      calls++;
      workerStarted();
      await gate;
      assert.deepEqual(accepted.plan, plan, "Persisted JSON must retain immutable plan order/fingerprint");
      await workerJournal.verifyPlan(reference, createHash("sha256").update(JSON.stringify(plan)).digest("hex"));
      assert.equal(await workerJournal.claim(reference, task.id, fingerprint), "accepted");
      await workerJournal.recordMaintenance!(reference, task.id, false);
    });
    await started;
    try {
      assert.deepEqual(await restarted.processBatch(async () => { throw new Error("Workers must not overlap"); }), { processed: 0 });
      assert.deepEqual(await restarted.processBatch(async () => { throw new Error("Immediate and scheduled work must not overlap"); }, reference), { processed: 0 });
    }
    finally { releaseWorker(); }
    await runningWorker;
    assert.equal(calls, 1);
    assert.equal((await pool.query("SELECT maintenance_pending FROM enquiry.tasks WHERE reference=$1", [reference])).rows[0].maintenance_pending, false);
    await assert.rejects(journal.verifyPlan(reference, "changed"));
    await pool.query("UPDATE enquiry.requests SET expires_at=now()-interval '1 minute' WHERE reference=$1", [reference]);
    await pool.query("UPDATE enquiry.tasks SET state='unknown' WHERE reference=$1", [reference]);
    await restarted.processBatch(async () => {});
    assert.equal((await pool.query("SELECT 1 FROM enquiry.requests WHERE reference=$1", [reference])).rowCount, 1, "Expired unresolved work must remain for reconciliation");
    await pool.query("UPDATE enquiry.tasks SET state='accepted' WHERE reference=$1", [reference]);
    await restarted.processBatch(async () => {});
    assert.equal((await pool.query("SELECT 1 FROM enquiry.requests WHERE reference=$1", [reference])).rowCount, 0, "Completed expired payload must be purged");
  } finally {
    await pool.query("DELETE FROM enquiry.requests WHERE reference=$1", [reference]);
    await pool.end();
  }
});

test("immediate PostgreSQL dispatch selects the saved enquiry and repeated dispatch cannot reclaim it", { skip: !database }, async () => {
  const url = new URL(database!);
  assert.ok(["localhost", "127.0.0.1"].includes(url.hostname) && url.pathname.endsWith("_enquiry_rehearsal"));
  const pool = new Pool({ connectionString: database, max: 3 });
  const store = new PostgresEnquiryJournal(pool);
  const references = [`test-immediate-${randomUUID()}`, `test-immediate-${randomUUID()}`];
  const plans = references.map((reference) => buildEnquiryDeliveryPlan({
    kind: "contact", fullName: "TEST Immediate", email: "immediate@example.invalid", phone: "00123456789", service: "hotels", query: "Synthetic only",
  }, { reference, submittedAt: new Date(), noticeAcknowledgedAt: new Date(), privacyNoticeVersion: "synthetic-test-only",
    pageUrl: "https://ahujaresidences.com/contact-us/", locale: "en", campaign: {} },
  { sheets: { environment: "development" }, salesforce: null, staffMail: null, guestMail: null }));
  try {
    for (const [index, reference] of references.entries()) {
      await store.accept({ key: randomUUID(), reference, payloadHash: `synthetic-${index}`, plan: plans[index], retentionDays: 1 });
    }
    const sent: string[] = [];
    const dispatch = async (accepted: Parameters<Parameters<PostgresEnquiryJournal["processBatch"]>[0]>[0], journal: ReturnType<PostgresEnquiryJournal["deliveryJournal"]>) => {
      sent.push(accepted.reference);
      const task = accepted.plan[0];
      const fingerprint = createHash("sha256").update(JSON.stringify(task)).digest("hex");
      assert.equal(await journal.claim(accepted.reference, task.id, fingerprint), "claimed");
      await journal.record(accepted.reference, task.id, { state: "accepted", receipt: "synthetic-immediate-receipt" });
    };
    assert.deepEqual(await store.processBatch(dispatch, references[1]), { processed: 1 });
    assert.deepEqual(sent, [references[1]], "Immediate delivery must not drain unrelated backlog first");
    assert.equal((await pool.query("SELECT state FROM enquiry.tasks WHERE reference=$1", [references[0]])).rows[0].state, "pending");
    assert.deepEqual(await store.processBatch(dispatch, references[1]), { processed: 0 });
    assert.deepEqual(sent, [references[1]], "A repeated submit must not append the accepted reference again");
  } finally {
    await pool.query("DELETE FROM enquiry.requests WHERE reference=ANY($1::text[])", [references]);
    await pool.end();
  }
});
