-- Owner operation in oeomkitthcqjrhywpiay / postgres, after the approved Vault entry.
-- The TEST dispatcher can renew only this connection; direct Vault reads remain denied.
CREATE SCHEMA IF NOT EXISTS enquiry_mail;
REVOKE ALL ON SCHEMA enquiry_mail FROM PUBLIC;

-- Retire the unused database HTTP prototype before activating the Vercel sender.
DROP FUNCTION IF EXISTS enquiry_mail.staging_access_token();

CREATE OR REPLACE FUNCTION enquiry_mail.staging_connection()
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog
AS $function$
DECLARE credential jsonb;
BEGIN
  IF current_database() <> 'postgres' THEN RAISE EXCEPTION 'Staging mail database mismatch'; END IF;
  SELECT decrypted_secret::jsonb INTO STRICT credential
    FROM vault.decrypted_secrets WHERE name='ahuja_staging_microsoft';
  RETURN credential;
END;
$function$;

CREATE OR REPLACE FUNCTION enquiry_mail.save_staging_connection(previous_digest text, credential jsonb)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog
AS $function$
DECLARE secret_id uuid; prior jsonb; scopes text[];
BEGIN
  IF current_database() <> 'postgres' THEN RAISE EXCEPTION 'Staging mail database mismatch'; END IF;
  scopes := string_to_array(credential->>'scope',' ');
  IF previous_digest !~ '^[0-9a-f]{64}$' OR previous_digest IS NULL
    OR credential->>'sender' IS DISTINCT FROM 'reservations@ahujaresidency.com'
    OR coalesce(length(credential->>'refresh_token'),0) NOT BETWEEN 32 AND 16384
    OR coalesce(length(credential->>'access_token'),0) NOT BETWEEN 32 AND 16384
    OR jsonb_typeof(credential->'expires_at') IS DISTINCT FROM 'number'
    OR (credential->>'expires_at')::numeric NOT BETWEEN extract(epoch FROM clock_timestamp())+30
      AND extract(epoch FROM clock_timestamp())+86400
    OR scopes IS NULL OR NOT (scopes <@ ARRAY['profile','openid','email','offline_access',
      'Mail.Send','https://graph.microsoft.com/Mail.Send'])
    OR NOT (scopes && ARRAY['Mail.Send','https://graph.microsoft.com/Mail.Send']) THEN
    RAISE EXCEPTION 'Staging mail renewal is not approved';
  END IF;
  PERFORM pg_advisory_xact_lock(1936941665,3);
  SELECT id,decrypted_secret::jsonb INTO STRICT secret_id,prior FROM vault.decrypted_secrets
    WHERE name='ahuja_staging_microsoft';
  IF encode(sha256(convert_to(prior->>'refresh_token','UTF8')),'hex') IS DISTINCT FROM previous_digest THEN
    RETURN false; -- Another invocation already saved a renewal; do not overwrite it.
  END IF;
  PERFORM vault.update_secret(secret_id,credential::text);
  RETURN true;
END;
$function$;

REVOKE ALL ON FUNCTION enquiry_mail.staging_connection() FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION enquiry_mail.save_staging_connection(text,jsonb) FROM PUBLIC,anon,authenticated;
GRANT CONNECT ON DATABASE postgres TO ahuja_enquiry_worker_test;
GRANT USAGE ON SCHEMA enquiry_mail TO ahuja_enquiry_worker_test;
GRANT EXECUTE ON FUNCTION enquiry_mail.staging_connection(),enquiry_mail.save_staging_connection(text,jsonb)
  TO ahuja_enquiry_worker_test;
