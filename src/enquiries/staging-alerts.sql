-- Temporary staging sender, explicitly approved by Akshay. Replace with Ahuja Microsoft 365.
-- Apply only after staging-monitor.sql, as owner of the dedicated Supabase postgres database.
ALTER TABLE enquiry_recovery.staging_events
  ADD COLUMN IF NOT EXISTS attempts integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS next_attempt_at timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS last_error text;

CREATE OR REPLACE FUNCTION enquiry_recovery.dispatch_staging_alerts()
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path = pg_catalog, extensions
AS $function$
DECLARE
  api_key text;
  event enquiry_recovery.staging_events%ROWTYPE;
  response extensions.http_response;
  receipt text;
  sent integer := 0;
  deferred integer := 0;
  observed text;
  payload jsonb;
  error_class text;
BEGIN
  IF NOT pg_try_advisory_xact_lock(1936941665, 2) THEN
    RETURN jsonb_build_object('skipped', true);
  END IF;
  SELECT decrypted_secret INTO api_key FROM vault.decrypted_secrets WHERE name = 'ahuja_staging_resend';
  IF api_key IS NULL OR api_key !~ '^re_[A-Za-z0-9_-]{15,}$' THEN
    RETURN jsonb_build_object('configured', false);
  END IF;
  -- Resend deduplicates for 24 hours. Hold older uncertain events rather than resending them.
  UPDATE enquiry_recovery.staging_events SET notification_state = 'held', last_error = 'retry-window-expired'
    WHERE notification_state = 'pending' AND observed_at <= now() - interval '23 hours';
  FOR event IN SELECT * FROM enquiry_recovery.staging_events
    WHERE notification_state = 'pending' AND next_attempt_at <= now()
    ORDER BY observed_at, id LIMIT 4 FOR UPDATE
  LOOP
    IF (SELECT count(*) FROM enquiry_recovery.staging_events
      WHERE notified_at >= date_trunc('day', now() AT TIME ZONE 'UTC') AT TIME ZONE 'UTC') >= 60 THEN
      EXIT;
    END IF;
    observed := to_char(event.observed_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"');
    -- Stable persisted fields make retries byte-for-byte equivalent for the same idempotency key.
    payload := jsonb_build_object(
      'from', 'Ahuja staging <onboarding@resend.dev>',
      'to', jsonb_build_array('akshaypatel.y@gmail.com'),
      'subject', CASE event.kind WHEN 'test' THEN '[STAGING TEST] Ahuja cloud enquiry alerts'
        WHEN 'failure' THEN '[STAGING FAILURE] Ahuja enquiry delivery needs attention'
        ELSE '[STAGING RECOVERED] Ahuja enquiry delivery is healthy' END,
      'text', CASE event.kind WHEN 'test'
        THEN 'This is a synthetic setup test of cloud email delivery. No actual outage is being reported.'
        WHEN 'failure' THEN 'A protected staging enquiry check needs attention.'
        ELSE 'A protected staging enquiry check recovered.' END || E'\n\nEnvironment: ' || event.environment ||
        E'\nObserved (UTC): ' || observed || E'\nResult: ' || event.reason ||
        E'\nEvent: ' || event.id || E'\n\nThese checks run from Supabase while your laptop is off.' ||
        E'\nReview: https://supabase.com/dashboard/project/oeomkitthcqjrhywpiay' ||
        E'\nScope: protected staging only. Public release and Salesforce writes remain disabled.');
    UPDATE enquiry_recovery.staging_events SET attempts = attempts + 1,
      next_attempt_at = now() + CASE WHEN attempts = 0 THEN interval '5 minutes'
        WHEN attempts = 1 THEN interval '15 minutes' ELSE interval '1 hour' END
      WHERE id = event.id;
    error_class := 'request-failed';
    receipt := NULL;
    BEGIN
      PERFORM extensions.http_reset_curlopt();
      PERFORM extensions.http_set_curlopt('CURLOPT_CONNECTTIMEOUT_MS', '10000');
      PERFORM extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS', '20000');
      SELECT * INTO response FROM extensions.http(ROW('POST', 'https://api.resend.com/emails',
        ARRAY[ROW('Authorization', 'Bearer ' || api_key)::extensions.http_header,
          ROW('Idempotency-Key', 'ahuja-staging/' || event.id)::extensions.http_header],
        'application/json', payload::text)::extensions.http_request);
      PERFORM extensions.http_reset_curlopt();
      IF response.status BETWEEN 200 AND 299 THEN
        error_class := 'invalid-provider-response';
        receipt := response.content::jsonb ->> 'id';
        IF receipt ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN
          UPDATE enquiry_recovery.staging_events SET notification_state = 'accepted',
            notified_at = clock_timestamp(), provider_receipt = receipt, last_error = NULL WHERE id = event.id;
          sent := sent + 1;
          CONTINUE;
        END IF;
      ELSIF response.status IN (400, 401, 403, 404, 409, 422) THEN
        UPDATE enquiry_recovery.staging_events SET notification_state = 'held', last_error = 'provider-rejected' WHERE id = event.id;
        deferred := deferred + 1;
        CONTINUE;
      ELSE
        error_class := 'provider-unavailable';
      END IF;
    EXCEPTION WHEN OTHERS THEN
      PERFORM extensions.http_reset_curlopt();
      -- Never put provider responses, Authorization headers or exception detail in job history.
    END;
    UPDATE enquiry_recovery.staging_events SET last_error = error_class WHERE id = event.id;
    deferred := deferred + 1;
  END LOOP;
  RETURN jsonb_build_object('configured', true, 'accepted', sent, 'deferred', deferred);
END;
$function$;
REVOKE ALL ON FUNCTION enquiry_recovery.dispatch_staging_alerts() FROM PUBLIC;
