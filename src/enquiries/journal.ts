import { createHash } from "node:crypto";
import type { Pool, PoolClient } from "pg";
import { enquiryPlanFingerprint, type DeliveryJournal, type DeliveryOutcome } from "./delivery.ts";
import type { DeliveryTask } from "./delivery-plan.ts";
import type { EnquiryHealth } from "./health.ts";

export class EnquiryConflict extends Error {}
export class EnquiryRateLimit extends Error {}

export type AcceptedEnquiry = { reference: string; plan: DeliveryTask[] };

/** Separate database identity. No Payload collection, file or process-memory fallback. */
export class PostgresEnquiryJournal {
  private pool: Pool;
  constructor(pool: Pool) { this.pool = pool; }

  /** Operator lookup only; verify the complete immutable plan before returning it. */
  async savedPlan(reference: string): Promise<AcceptedEnquiry | undefined> {
    if (!/^[a-zA-Z0-9_-]{8,100}$/.test(reference)) throw new Error("Invalid saved enquiry reference");
    const result = await this.pool.query("SELECT plan,plan_hash FROM enquiry.requests WHERE reference=$1", [reference]);
    const row = result.rows[0];
    if (!row) return undefined;
    if (enquiryPlanFingerprint(row.plan) !== row.plan_hash) throw new Error("Altered accepted plan");
    return { reference, plan: row.plan };
  }

  async accept(input: {
    key: string; reference: string; payloadHash: string; plan: DeliveryTask[]; retentionDays: number;
  }): Promise<AcceptedEnquiry> {
    if (!Number.isInteger(input.retentionDays) || input.retentionDays < 1 || input.retentionDays > 365) {
      throw new Error("Explicit retention required");
    }
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      // Also bounds aggregate public acceptance, without retaining visitor IPs.
      await client.query("SELECT pg_advisory_xact_lock(246813579)");
      const existing = await client.query("SELECT reference,payload_hash,plan FROM enquiry.requests WHERE idempotency_key=$1", [input.key]);
      if (existing.rows[0]) {
        if (existing.rows[0].payload_hash !== input.payloadHash) throw new EnquiryConflict("Changed enquiry");
        await client.query("COMMIT");
        return { reference: existing.rows[0].reference, plan: existing.rows[0].plan };
      }
      const rate = await client.query("SELECT count(*)::int AS count FROM enquiry.requests WHERE created_at > now()-interval '1 hour'");
      if (rate.rows[0].count >= 100) throw new EnquiryRateLimit("Acceptance limit reached");
      await client.query(`INSERT INTO enquiry.requests
        (idempotency_key,reference,payload_hash,plan_hash,plan,expires_at)
        VALUES ($1,$2,$3,$4,$5,now()+$6*interval '1 day')`, [
        input.key, input.reference, input.payloadHash, enquiryPlanFingerprint(input.plan), JSON.stringify(input.plan), input.retentionDays,
      ]);
      for (const task of input.plan) {
        await client.query("INSERT INTO enquiry.tasks(reference,task_id,fingerprint) VALUES($1,$2,$3)", [
          input.reference, task.id, createHash("sha256").update(JSON.stringify(task)).digest("hex"),
        ]);
      }
      await client.query("COMMIT");
      return { reference: input.reference, plan: input.plan };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally { client.release(); }
  }

  /** Transaction lock serializes dispatch/table maintenance across worker invocations. */
  async processBatch(run: (accepted: AcceptedEnquiry, journal: DeliveryJournal) => Promise<void>, reference?: string) {
    const client = await this.pool.connect();
    try {
      // A transaction lock avoids unsafe session locks through hosted transaction poolers.
      await client.query("BEGIN");
      const lock = await client.query("SELECT pg_try_advisory_xact_lock(246813580) AS acquired");
      if (!lock.rows[0].acquired) { await client.query("ROLLBACK"); return { processed: 0 }; }
      const due = await client.query(`SELECT r.reference,r.plan FROM enquiry.requests r
        WHERE r.expires_at > now() AND ($1::text IS NULL OR r.reference=$1)
          AND EXISTS (SELECT 1 FROM enquiry.tasks t WHERE t.reference=r.reference
          AND (t.state='pending' OR (t.state='rejected' AND t.retryable AND t.retry_at<=now())
            OR (t.state='accepted' AND t.maintenance_pending)))
        ORDER BY r.created_at LIMIT 2`, [reference ?? null]);
      // Keep the lock connection separate: claims/receipts commit before/after network I/O.
      const journal = this.deliveryJournal();
      for (const row of due.rows) await run({ reference: row.reference, plan: row.plan }, journal);
      await this.expireCompleted(client);
      await client.query("COMMIT");
      return { processed: due.rows.length };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally { client.release(); }
  }

  private async expireCompleted(client: PoolClient) {
    // Unresolved work is retained for operator reconciliation, never silently discarded.
    await client.query(`DELETE FROM enquiry.requests r WHERE r.expires_at<=now() AND NOT EXISTS
      (SELECT 1 FROM enquiry.tasks t WHERE t.reference=r.reference
       AND (t.state<>'accepted' OR t.maintenance_pending))`);
  }

  async recordWorkerHeartbeat() {
    await this.pool.query(`INSERT INTO enquiry.worker_status(singleton,completed_at) VALUES(true,now())
      ON CONFLICT(singleton) DO UPDATE SET completed_at=excluded.completed_at`);
  }

  async health(): Promise<EnquiryHealth> {
    const result = await this.pool.query(`WITH held_staff_mail AS (
      SELECT mail.reference FROM enquiry.tasks mail JOIN enquiry.requests r ON r.reference=mail.reference
      WHERE mail.task_id='staff-email' AND mail.state='unknown' AND json_array_length(r.plan)=3
        AND encode(sha256(convert_to(r.plan::text,'UTF8')),'hex')=r.plan_hash
        AND EXISTS (SELECT 1 FROM json_array_elements(r.plan) p
          WHERE p->>'id'='staff-email' AND p->>'provider'='mail'
            AND encode(sha256(convert_to(p::text,'UTF8')),'hex')=mail.fingerprint)
        AND (SELECT count(DISTINCT p->>'provider') FROM json_array_elements(r.plan) p
          JOIN enquiry.tasks completed ON completed.reference=r.reference AND completed.task_id=p->>'id'
          WHERE p->>'provider' IN ('sheets','salesforce') AND completed.state='accepted'
            AND encode(sha256(convert_to(p::text,'UTF8')),'hex')=completed.fingerprint
            AND completed.receipt IS NOT NULL AND btrim(completed.receipt)<>'' AND NOT completed.maintenance_pending)=2
      ) SELECT
      count(*) FILTER (WHERE t.state IN ('pending','in_flight') OR (t.state='rejected' AND t.retryable))::int AS pending,
      count(*) FILTER (WHERE t.state='unknown')::int AS unknown,
      count(*) FILTER (WHERE t.state='in_flight' AND (t.claimed_at IS NULL OR t.claimed_at<now()-interval '5 minutes'))::int AS interrupted,
      count(*) FILTER (WHERE t.state='rejected' AND NOT t.retryable)::int AS rejected,
      count(*) FILTER (WHERE t.maintenance_pending)::int AS maintenance,
      count(*) FILTER (WHERE (t.state<>'accepted' OR t.maintenance_pending) AND r.created_at<now()-interval '5 minutes')::int AS overdue,
      count(*) FILTER (WHERE held.reference IS NOT NULL)::int AS held_staff_mail,
      count(*) FILTER (WHERE held.reference IS NOT NULL AND r.created_at<now()-interval '5 minutes')::int AS overdue_held_staff_mail,
      (SELECT extract(epoch FROM now()-completed_at)::float8 FROM enquiry.worker_status WHERE singleton) AS heartbeat_age
      FROM enquiry.tasks t JOIN enquiry.requests r ON r.reference=t.reference
      LEFT JOIN held_staff_mail held ON held.reference=t.reference AND t.task_id='staff-email'`);
    const row = result.rows[0];
    return { pending: row.pending, unknown: row.unknown, interrupted: row.interrupted, rejected: row.rejected,
      maintenance: row.maintenance, overdue: row.overdue, heldStaffMail: row.held_staff_mail,
      overdueHeldStaffMail: row.overdue_held_staff_mail, heartbeatAgeSeconds: row.heartbeat_age ?? null };
  }

  deliveryJournal(): DeliveryJournal {
    const pool = this.pool;
    return {
      async verifyPlan(reference, fingerprint) {
        const result = await pool.query("SELECT 1 FROM enquiry.requests WHERE reference=$1 AND plan_hash=$2 AND expires_at>now()", [reference, fingerprint]);
        if (!result.rowCount) throw new Error("Missing or altered accepted plan");
      },
      async claim(reference, taskId, fingerprint) {
        const result = await pool.query(`UPDATE enquiry.tasks SET state='in_flight',retryable=false,retry_at=NULL,claimed_at=now()
          WHERE reference=$1 AND task_id=$2 AND fingerprint=$3
          AND (state='pending' OR (state='rejected' AND retryable AND retry_at<=now())) RETURNING task_id`, [reference, taskId, fingerprint]);
        if (result.rowCount) return "claimed";
        const prior = await pool.query("SELECT state,fingerprint FROM enquiry.tasks WHERE reference=$1 AND task_id=$2", [reference, taskId]);
        if (!prior.rows[0] || prior.rows[0].fingerprint !== fingerprint) throw new Error("Missing or altered task");
        return prior.rows[0].state === "accepted" ? "accepted" : "blocked";
      },
      async record(reference, taskId, outcome: DeliveryOutcome) {
        const result = await pool.query(`UPDATE enquiry.tasks SET state=$3,receipt=$4,retryable=$5,
          retry_at=CASE WHEN $5 THEN now()+$6*interval '1 millisecond' ELSE NULL END,maintenance_pending=$7
          WHERE reference=$1 AND task_id=$2 AND state='in_flight'`, [
          reference, taskId, outcome.state, outcome.state === "accepted" ? outcome.receipt : null,
          outcome.state === "rejected" && outcome.retryable,
          outcome.state === "rejected" ? Math.max(outcome.retryAfterMs ?? 60_000, 60_000) : 0,
          outcome.state === "accepted" && !!outcome.maintenancePending,
        ]);
        if (!result.rowCount) throw new Error("Delivery claim not held");
      },
      async recordMaintenance(reference, taskId, pending) {
        await pool.query("UPDATE enquiry.tasks SET maintenance_pending=$3 WHERE reference=$1 AND task_id=$2 AND state='accepted'", [reference, taskId, pending]);
      },
    };
  }
}
