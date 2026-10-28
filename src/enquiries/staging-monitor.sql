-- Owner-only monitoring in the dedicated Supabase resource's postgres database.
-- Observe capabilities without running recovery, changing enquiries, or reading guest data.
CREATE SCHEMA IF NOT EXISTS enquiry_recovery;
REVOKE ALL ON SCHEMA enquiry_recovery FROM PUBLIC;

CREATE TABLE IF NOT EXISTS enquiry_recovery.staging_checks (
  environment text PRIMARY KEY CHECK (environment IN ('preview', 'production-staged')),
  healthy boolean NOT NULL,
  reason text NOT NULL CHECK (reason IN ('healthy', 'configuration-error', 'http-failure',
    'invalid-response', 'delivery-not-ready', 'request-failed')),
  checked_at timestamptz NOT NULL,
  revision bigint NOT NULL CHECK (revision > 0)
);
CREATE TABLE IF NOT EXISTS enquiry_recovery.staging_events (
  id uuid PRIMARY KEY,
  environment text NOT NULL REFERENCES enquiry_recovery.staging_checks(environment),
  revision bigint,
  kind text NOT NULL CHECK (kind IN ('failure', 'recovery', 'test')),
  reason text NOT NULL CHECK (reason IN ('healthy', 'configuration-error', 'http-failure',
    'invalid-response', 'delivery-not-ready', 'request-failed', 'synthetic-self-test')),
  observed_at timestamptz NOT NULL,
  notification_state text NOT NULL DEFAULT 'pending'
    CHECK (notification_state IN ('pending', 'accepted', 'held')),
  notified_at timestamptz,
  provider_receipt text,
  UNIQUE (environment, revision)
);
ALTER TABLE enquiry_recovery.staging_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiry_recovery.staging_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON ALL TABLES IN SCHEMA enquiry_recovery FROM PUBLIC;

CREATE OR REPLACE FUNCTION enquiry_recovery.staging_health_reason(
  response_status integer, body jsonb, target_environment text
) RETURNS text LANGUAGE sql IMMUTABLE SECURITY INVOKER SET search_path = pg_catalog
AS $function$
  SELECT CASE
    WHEN target_environment IS NULL OR target_environment NOT IN ('preview', 'production-staged')
      THEN 'configuration-error'
    WHEN response_status IS DISTINCT FROM 200 THEN 'http-failure'
    WHEN jsonb_typeof(body) IS DISTINCT FROM 'object' THEN 'invalid-response'
    WHEN body -> 'enabled' IS DISTINCT FROM 'true'::jsonb
      OR body -> 'recoveryReady' IS DISTINCT FROM 'true'::jsonb
      OR body -> 'syntheticOnly' IS DISTINCT FROM to_jsonb(target_environment = 'preview')
      OR body ->> 'noticeVersion' IS DISTINCT FROM CASE target_environment
        WHEN 'preview' THEN 'synthetic-test-only-v1' ELSE 'sheets-enquiry-v1' END
      THEN 'delivery-not-ready'
    ELSE 'healthy'
  END
$function$;

CREATE OR REPLACE FUNCTION enquiry_recovery.check_staging()
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER
SET search_path = pg_catalog, extensions
AS $function$
DECLARE
  environment_name text;
  worker_environment text;
  target_url text;
  protection_secret text;
  check_reason text;
  check_healthy boolean;
  previous enquiry_recovery.staging_checks%ROWTYPE;
  next_revision bigint;
  response extensions.http_response;
  checked_time timestamptz;
  failures integer := 0;
  transitions integer := 0;
BEGIN
  IF NOT pg_try_advisory_xact_lock(1936941665, 1) THEN
    RETURN jsonb_build_object('skipped', true);
  END IF;
  FOREACH environment_name IN ARRAY ARRAY['preview', 'production-staged'] LOOP
    worker_environment := CASE environment_name WHEN 'preview' THEN 'preview' ELSE 'production' END;
    check_reason := 'configuration-error';
    BEGIN
      SELECT decrypted_secret INTO STRICT target_url FROM vault.decrypted_secrets
        WHERE name = 'ahuja_enquiry_' || worker_environment || '_url';
      SELECT decrypted_secret INTO STRICT protection_secret FROM vault.decrypted_secrets
        WHERE name = 'ahuja_enquiry_vercel_protection';
      -- Immutable protected staging hosts only. The public alias can never match.
      IF target_url ~ '^https://ahuja-residences-website-[a-z0-9]+-akshaypatelys-projects[.]vercel[.]app/api/internal/enquiries/process/$'
        AND length(protection_secret) = 32 THEN
        check_reason := 'request-failed';
        PERFORM extensions.http_reset_curlopt();
        PERFORM extensions.http_set_curlopt('CURLOPT_CONNECTTIMEOUT_MS', '10000');
        PERFORM extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS', '20000');
        SELECT * INTO response FROM extensions.http(ROW(
          'GET', replace(target_url, '/api/internal/enquiries/process/', '/api/enquiries/'),
          ARRAY[ROW('x-vercel-protection-bypass', protection_secret)::extensions.http_header],
          NULL, NULL
        )::extensions.http_request);
        PERFORM extensions.http_reset_curlopt();
        IF response.status = 200 THEN
          check_reason := 'invalid-response';
          check_reason := enquiry_recovery.staging_health_reason(response.status, response.content::jsonb, environment_name);
        ELSE
          check_reason := 'http-failure';
        END IF;
      END IF;
    EXCEPTION WHEN OTHERS THEN
      PERFORM extensions.http_reset_curlopt();
      -- Keep only the current safe error class, never exception text or response bodies.
    END;
    checked_time := clock_timestamp();
    check_healthy := check_reason = 'healthy';
    SELECT * INTO previous FROM enquiry_recovery.staging_checks WHERE environment = environment_name FOR UPDATE;
    next_revision := COALESCE(previous.revision, 0) + CASE
      WHEN previous.environment IS NULL OR previous.healthy IS DISTINCT FROM check_healthy THEN 1 ELSE 0 END;
    INSERT INTO enquiry_recovery.staging_checks VALUES
      (environment_name, check_healthy, check_reason, checked_time, next_revision)
      ON CONFLICT (environment) DO UPDATE SET healthy = EXCLUDED.healthy,
        reason = EXCLUDED.reason, checked_at = EXCLUDED.checked_at, revision = EXCLUDED.revision;
    IF (previous.environment IS NULL AND NOT check_healthy)
      OR (previous.environment IS NOT NULL AND previous.healthy IS DISTINCT FROM check_healthy) THEN
      INSERT INTO enquiry_recovery.staging_events(id, environment, revision, kind, reason, observed_at)
        VALUES (md5('ahuja-staging/' || environment_name || '/' || next_revision)::uuid,
          environment_name, next_revision, CASE WHEN check_healthy THEN 'recovery' ELSE 'failure' END,
          check_reason, checked_time);
      transitions := transitions + 1;
    END IF;
    IF NOT check_healthy THEN failures := failures + 1; END IF;
  END LOOP;
  RETURN jsonb_build_object('checked', 2, 'failed', failures, 'transitions', transitions);
END;
$function$;
REVOKE ALL ON FUNCTION enquiry_recovery.staging_health_reason(integer, jsonb, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION enquiry_recovery.check_staging() FROM PUBLIC;
