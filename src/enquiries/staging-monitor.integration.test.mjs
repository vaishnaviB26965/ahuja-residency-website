import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import pg from "pg";

const database = process.env.ENQUIRY_TEST_DATABASE_URL;
test("cloud staging checks detect failed delivery without running recovery or leaking response data", { skip: !database }, async () => {
  const url = new URL(database);
  assert.ok(["127.0.0.1", "localhost"].includes(url.hostname) && url.pathname.endsWith("_enquiry_rehearsal"));
  const name = `monitor_${randomBytes(6).toString("hex")}_enquiry_rehearsal`;
  const role = `monitor_${randomBytes(6).toString("hex")}`;
  const admin = new pg.Pool({ connectionString: url.href, max: 1 });
  await admin.query(`CREATE DATABASE ${name}`);
  url.pathname = name;
  const pool = new pg.Pool({ connectionString: url.href, max: 2 });
  let roleCreated = false;
  try {
    // A deterministic HTTP transport exercises the installed SQL without external calls.
    await pool.query(`
      CREATE SCHEMA extensions; CREATE SCHEMA vault;
      CREATE TYPE extensions.http_header AS (field text, value text);
      CREATE TYPE extensions.http_request AS (method text, uri text, headers extensions.http_header[], content_type text, content text);
      CREATE TYPE extensions.http_response AS (status integer, content_type text, headers extensions.http_header[], content text);
      CREATE TABLE vault.decrypted_secrets(name text PRIMARY KEY, decrypted_secret text);
      CREATE TABLE public.fixture(environment text PRIMARY KEY, status integer, body text);
      CREATE TABLE public.calls(uri text, headers extensions.http_header[], content text);
      CREATE FUNCTION extensions.http_reset_curlopt() RETURNS boolean LANGUAGE sql AS 'SELECT true';
      CREATE FUNCTION extensions.http_set_curlopt(text,text) RETURNS boolean LANGUAGE sql AS 'SELECT true';
      CREATE FUNCTION extensions.http(request extensions.http_request) RETURNS extensions.http_response LANGUAGE plpgsql AS $$
      DECLARE fixture public.fixture%ROWTYPE; BEGIN
        INSERT INTO public.calls VALUES(request.uri,request.headers,request.content);
        SELECT * INTO STRICT fixture FROM public.fixture WHERE environment = CASE
          WHEN request.uri = 'https://api.resend.com/emails' THEN 'mailer'
          WHEN request.uri LIKE '%-preview-%' THEN 'preview' ELSE 'production-staged' END;
        IF fixture.status = 0 THEN RAISE EXCEPTION 'Private transport detail'; END IF;
        RETURN ROW(fixture.status,'application/json',NULL,fixture.body)::extensions.http_response;
      END $$;
      INSERT INTO vault.decrypted_secrets VALUES
        ('ahuja_enquiry_preview_url','https://ahuja-residences-website-preview-akshaypatelys-projects.vercel.app/api/internal/enquiries/process/'),
        ('ahuja_enquiry_production_url','https://ahuja-residences-website-prod-akshaypatelys-projects.vercel.app/api/internal/enquiries/process/'),
        ('ahuja_enquiry_vercel_protection',repeat('x',32));
    `);
    for (const environment of ["preview", "production-staged"]) {
      await pool.query("INSERT INTO public.fixture VALUES($1,200,$2)", [environment, JSON.stringify({ enabled: true,
        recoveryReady: true, syntheticOnly: environment === "preview", noticeVersion: environment === "preview" ? "synthetic-test-only-v1" : "sheets-enquiry-v1" })]);
    }
    await pool.query(await readFile(new URL("./staging-monitor.sql", import.meta.url), "utf8"));
    assert.deepEqual((await pool.query(`SELECT relrowsecurity FROM pg_class
      WHERE oid IN ('enquiry_recovery.staging_checks'::regclass,'enquiry_recovery.staging_events'::regclass)`)).rows,
    [{ relrowsecurity: true }, { relrowsecurity: true }], "Private monitor tables must explicitly enable RLS");
    const check = async () => (await pool.query("SELECT enquiry_recovery.check_staging() AS result")).rows[0].result;
    assert.deepEqual(await check(), { checked: 2, failed: 0, transitions: 0 });
    await pool.query("UPDATE public.fixture SET body=replace(body,'\"recoveryReady\":true','\"recoveryReady\":false') WHERE environment='preview'");
    assert.deepEqual(await check(), { checked: 2, failed: 1, transitions: 1 });
    assert.deepEqual(await check(), { checked: 2, failed: 1, transitions: 0 }, "An unchanged incident must not enqueue duplicate mail");
    await pool.query("UPDATE public.fixture SET body='private malformed response' WHERE environment='preview'");
    assert.deepEqual(await check(), { checked: 2, failed: 1, transitions: 0 });
    assert.equal((await pool.query("SELECT reason FROM enquiry_recovery.staging_checks WHERE environment='preview'")).rows[0].reason, "invalid-response");
    await pool.query("UPDATE public.fixture SET body=$1 WHERE environment='preview'", [JSON.stringify({ enabled: true, recoveryReady: true,
      syntheticOnly: true, noticeVersion: "synthetic-test-only-v1" })]);
    assert.deepEqual(await check(), { checked: 2, failed: 0, transitions: 1 });
    assert.deepEqual((await pool.query("SELECT kind FROM enquiry_recovery.staging_events ORDER BY revision")).rows.map(row => row.kind), ["failure", "recovery"]);
    assert.ok(!(JSON.stringify((await pool.query("SELECT * FROM enquiry_recovery.staging_events")).rows)).includes("private malformed"));
    const requests = (await pool.query("SELECT uri,cardinality(headers) AS header_count,(headers[1]).field AS header_name FROM public.calls")).rows;
    assert.ok(requests.every(row => row.uri.endsWith("/api/enquiries/") && row.header_count === 1 && row.header_name === "x-vercel-protection-bypass"));
    await pool.query("UPDATE public.fixture SET status=0 WHERE environment='preview'");
    assert.deepEqual(await check(), { checked: 2, failed: 1, transitions: 1 });
    assert.equal((await pool.query("SELECT reason FROM enquiry_recovery.staging_checks WHERE environment='preview'")).rows[0].reason, "request-failed");
    await pool.query("UPDATE public.fixture SET status=503 WHERE environment='preview'");
    assert.deepEqual(await check(), { checked: 2, failed: 1, transitions: 0 });
    assert.equal((await pool.query("SELECT reason FROM enquiry_recovery.staging_checks WHERE environment='preview'")).rows[0].reason, "http-failure");
    await pool.query("UPDATE public.fixture SET status=200 WHERE environment='preview'");
    assert.deepEqual(await check(), { checked: 2, failed: 0, transitions: 1 });
    await pool.query("UPDATE vault.decrypted_secrets SET decrypted_secret='https://ahuja-residences-website.vercel.app/api/internal/enquiries/process/' WHERE name='ahuja_enquiry_preview_url'");
    assert.deepEqual(await check(), { checked: 2, failed: 1, transitions: 1 });
    assert.equal((await pool.query("SELECT reason FROM enquiry_recovery.staging_checks WHERE environment='preview'")).rows[0].reason, "configuration-error");
    assert.ok((await pool.query("SELECT uri FROM public.calls")).rows.every(row => !row.uri.includes("website.vercel.app")), "The public alias must never be requested");
    const holding = await pool.connect();
    try {
      await holding.query("BEGIN"); await holding.query("SELECT pg_advisory_xact_lock(1936941665,1)");
      assert.deepEqual(await check(), { skipped: true }, "Scheduled checks cannot overlap");
    } finally { await holding.query("ROLLBACK"); holding.release(); }
    await pool.query(await readFile(new URL("./staging-alerts.sql", import.meta.url), "utf8"));
    const dispatch = async () => (await pool.query("SELECT enquiry_recovery.dispatch_staging_alerts() AS result")).rows[0].result;
    assert.deepEqual(await dispatch(), { configured: false }, "A missing sender is reported truthfully");
    await pool.query("UPDATE enquiry_recovery.staging_events SET notification_state='accepted'");
    await pool.query("INSERT INTO vault.decrypted_secrets VALUES('ahuja_staging_resend',$1)", ["re_" + "x".repeat(20)]);
    const receipt = "00000000-0000-4000-8000-000000000001";
    await pool.query("INSERT INTO public.fixture VALUES('mailer',200,$1)", [JSON.stringify({ id: receipt })]);
    const enqueue = async (id) => pool.query("INSERT INTO enquiry_recovery.staging_events(id,environment,kind,reason,observed_at) VALUES($1,'preview','test','synthetic-self-test',now())", [id]);
    const first = "00000000-0000-4000-8000-000000000002";
    await enqueue(first);
    assert.deepEqual(await dispatch(), { configured: true, accepted: 1, deferred: 0 });
    assert.deepEqual(await dispatch(), { configured: true, accepted: 0, deferred: 0 }, "Accepted messages cannot resend");
    const second = "00000000-0000-4000-8000-000000000003";
    await enqueue(second);
    await pool.query("UPDATE public.fixture SET status=503 WHERE environment='mailer'");
    assert.deepEqual(await dispatch(), { configured: true, accepted: 0, deferred: 1 });
    await pool.query("UPDATE public.fixture SET status=200 WHERE environment='mailer'");
    await pool.query("UPDATE enquiry_recovery.staging_events SET next_attempt_at=now() WHERE id=$1", [second]);
    assert.deepEqual(await dispatch(), { configured: true, accepted: 1, deferred: 0 });
    const mailRequests = (await pool.query("SELECT content, (headers[2]).value AS idempotency_key FROM public.calls WHERE uri='https://api.resend.com/emails'")).rows;
    assert.deepEqual(mailRequests[1], mailRequests[2], "An uncertain send retries the same key and unchanged payload");
    assert.deepEqual(JSON.parse(mailRequests[0].content).to, ["akshaypatel.y@gmail.com"]);
    const third = "00000000-0000-4000-8000-000000000004";
    await enqueue(third);
    await pool.query("UPDATE public.fixture SET status=401 WHERE environment='mailer'");
    assert.deepEqual(await dispatch(), { configured: true, accepted: 0, deferred: 1 });
    assert.equal((await pool.query("SELECT notification_state FROM enquiry_recovery.staging_events WHERE id=$1", [third])).rows[0].notification_state, "held");
    const fourth = "00000000-0000-4000-8000-000000000005";
    await enqueue(fourth);
    await pool.query("UPDATE enquiry_recovery.staging_events SET observed_at=now()-interval '23 hours' WHERE id=$1", [fourth]);
    assert.deepEqual(await dispatch(), { configured: true, accepted: 0, deferred: 0 });
    assert.equal((await pool.query("SELECT last_error FROM enquiry_recovery.staging_events WHERE id=$1", [fourth])).rows[0].last_error, "retry-window-expired");
    await pool.query("UPDATE vault.decrypted_secrets SET decrypted_secret='https://ahuja-residences-website-preview-akshaypatelys-projects.vercel.app/api/internal/enquiries/process/' WHERE name='ahuja_enquiry_preview_url'");
    assert.equal((await check()).failed, 0);
    await pool.query("CREATE FUNCTION enquiry_recovery.tracker_retention_ready() RETURNS boolean LANGUAGE sql AS 'SELECT false'");
    assert.deepEqual(await check(), { checked: 2, failed: 0, transitions: 0 }, "Retired expiry automation must not affect the existing delivery monitor");
    await pool.query(`CREATE ROLE ${role}`); roleCreated = true;
    const limited = await pool.connect();
    try {
      await limited.query(`SET ROLE ${role}`);
      for (const sql of ["SELECT enquiry_recovery.check_staging()", "SELECT enquiry_recovery.dispatch_staging_alerts()", "SELECT * FROM enquiry_recovery.staging_events"]) {
        await assert.rejects(limited.query(sql), error => error.code === "42501");
      }
    } finally { await limited.query("RESET ROLE"); limited.release(); }
  } finally {
    await pool.end();
    await admin.query(`DROP DATABASE ${name} WITH (FORCE)`);
    if (roleCreated) await admin.query(`DROP ROLE ${role}`);
    await admin.end();
  }
});
