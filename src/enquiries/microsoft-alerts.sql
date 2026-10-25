-- Dedicated enquiry postgres database only. Does not activate or replace the existing alert job.
ALTER TABLE enquiry_recovery.staging_events ADD COLUMN IF NOT EXISTS notification_claim uuid;

CREATE OR REPLACE FUNCTION enquiry_mail.claim_staging_alert()
RETURNS TABLE(event_id uuid,claim_id uuid,kind text,payload jsonb)
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog
AS $function$
DECLARE event enquiry_recovery.staging_events%ROWTYPE; claim uuid; observed text; subject text;
BEGIN
  IF (SELECT count(*) FROM enquiry_recovery.staging_events WHERE
    notified_at >= date_trunc('day',now() AT TIME ZONE 'UTC') AT TIME ZONE 'UTC') >= 60 THEN RETURN; END IF;
  SELECT e.* INTO event FROM enquiry_recovery.staging_events e
    WHERE (e.notification_state='pending' OR (e.kind='test' AND e.notification_state='held'
      AND e.last_error='microsoft-test-ready')) AND e.next_attempt_at<=now()
    ORDER BY e.observed_at,e.id LIMIT 1 FOR UPDATE SKIP LOCKED;
  IF NOT FOUND THEN RETURN; END IF;
  claim:=gen_random_uuid();
  -- Commit this claim before Vercel contacts Graph. Held claims never become eligible automatically.
  UPDATE enquiry_recovery.staging_events SET notification_state='held',notification_claim=claim,
    attempts=attempts+1,last_error='microsoft-dispatching' WHERE id=event.id;
  observed:=to_char(event.observed_at AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"');
  subject:=CASE event.kind WHEN 'test' THEN '[STAGING TEST] Ahuja cloud enquiry alerts'
    WHEN 'failure' THEN '[STAGING FAILURE] Ahuja enquiry delivery needs attention'
    ELSE '[STAGING RECOVERED] Ahuja enquiry delivery is healthy' END;
  RETURN QUERY SELECT event.id,claim,event.kind,jsonb_build_object(
    'sender','reservations@ahujaresidency.com',
    'to',CASE WHEN event.kind='test' THEN jsonb_build_array('akshaypatel.y@gmail.com','reservations@ahujaresidency.com')
      ELSE jsonb_build_array('reservations@ahujaresidency.com') END,
    'cc','[]'::jsonb,'replyTo','[]'::jsonb,'subject',subject||' — '||event.id,
    'text',CASE event.kind WHEN 'test'
      THEN 'Synthetic cloud alert test. No actual outage is being reported.'
      WHEN 'failure' THEN 'A protected staging enquiry check needs attention.'
      ELSE 'A protected staging enquiry check recovered.' END
      ||E'\n\nEnvironment: '||event.environment||E'\nObserved (UTC): '||observed
      ||E'\nResult: '||event.reason||E'\nEvent: '||event.id
      ||E'\n\nChecks run from Supabase while your laptop is off.'
      ||E'\nReview: https://supabase.com/dashboard/project/oeomkitthcqjrhywpiay'
      ||E'\nScope: protected staging only.');
END;
$function$;

CREATE OR REPLACE FUNCTION enquiry_mail.finish_staging_alert(
  event_id uuid,claim_id uuid,outcome text,retry_seconds integer DEFAULT 60
) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog
AS $function$
BEGIN
  IF outcome NOT IN ('accepted','rejected','unknown','retry') OR outcome IS NULL
    OR retry_seconds NOT BETWEEN 60 AND 86400 OR retry_seconds IS NULL THEN
    RAISE EXCEPTION 'Unapproved staging alert outcome';
  END IF;
  UPDATE enquiry_recovery.staging_events SET
    notification_state=CASE outcome WHEN 'accepted' THEN 'accepted' WHEN 'retry' THEN 'pending' ELSE 'held' END,
    notified_at=CASE WHEN outcome='accepted' THEN clock_timestamp() ELSE notified_at END,
    provider_receipt=CASE WHEN outcome='accepted' THEN 'graph-accepted' ELSE provider_receipt END,
    last_error=CASE outcome WHEN 'accepted' THEN NULL WHEN 'rejected' THEN 'microsoft-rejected'
      WHEN 'retry' THEN 'microsoft-throttled' ELSE 'microsoft-outcome-unknown' END,
    next_attempt_at=clock_timestamp()+make_interval(secs=>retry_seconds)
    WHERE id=event_id AND notification_claim=claim_id AND notification_state='held'
      AND last_error='microsoft-dispatching';
  IF NOT FOUND THEN RAISE EXCEPTION 'Staging alert claim does not match'; END IF;
END;
$function$;
REVOKE ALL ON FUNCTION enquiry_mail.claim_staging_alert() FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION enquiry_mail.finish_staging_alert(uuid,uuid,text,integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION enquiry_mail.claim_staging_alert(),
  enquiry_mail.finish_staging_alert(uuid,uuid,text,integer) TO ahuja_enquiry_worker_test;

-- The existing job can be moved here only after verified Microsoft cloud delivery.
CREATE OR REPLACE FUNCTION enquiry_recovery.dispatch_microsoft_staging_alerts()
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=pg_catalog,extensions
AS $function$
DECLARE target_url text; protection text; worker text; response extensions.http_response;
BEGIN
  IF NOT pg_try_advisory_xact_lock(1936941665,2) THEN RETURN jsonb_build_object('skipped',true); END IF;
  SELECT decrypted_secret INTO STRICT target_url FROM vault.decrypted_secrets WHERE name='ahuja_enquiry_preview_url';
  SELECT decrypted_secret INTO STRICT protection FROM vault.decrypted_secrets WHERE name='ahuja_enquiry_vercel_protection';
  SELECT decrypted_secret INTO STRICT worker FROM vault.decrypted_secrets WHERE name='ahuja_enquiry_preview_worker';
  IF target_url !~ '^https://ahuja-residences-website-[a-z0-9]+-akshaypatelys-projects[.]vercel[.]app/api/internal/enquiries/process/$'
    OR length(protection)<>32 OR length(worker)<32 THEN RETURN jsonb_build_object('configured',false); END IF;
  target_url:=replace(target_url,'/api/internal/enquiries/process/','/api/internal/enquiries/alerts/');
  PERFORM extensions.http_reset_curlopt();
  PERFORM extensions.http_set_curlopt('CURLOPT_CONNECTTIMEOUT_MS','10000');
  PERFORM extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS','20000');
  SELECT * INTO response FROM extensions.http(ROW('POST',target_url,
    ARRAY[ROW('x-vercel-protection-bypass',protection)::extensions.http_header,
      ROW('Authorization','Bearer '||worker)::extensions.http_header],
    'application/json','{}')::extensions.http_request);
  PERFORM extensions.http_reset_curlopt();
  RETURN jsonb_build_object('configured',true,'worker_ready',response.status=200);
EXCEPTION WHEN OTHERS THEN
  PERFORM extensions.http_reset_curlopt();
  RETURN jsonb_build_object('configured',false,'reason','request-failed');
END;
$function$;
REVOKE ALL ON FUNCTION enquiry_recovery.dispatch_microsoft_staging_alerts() FROM PUBLIC;
