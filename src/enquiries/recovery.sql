-- Owner-only Supabase postgres database; never apply to the CMS or runtime databases.
-- Requires pg_cron, http (extensions schema), and private Vault entries documented in DEPLOYMENT.md.
CREATE SCHEMA IF NOT EXISTS enquiry_recovery;
REVOKE ALL ON SCHEMA enquiry_recovery FROM PUBLIC;

CREATE OR REPLACE FUNCTION enquiry_recovery.run(target_environment text)
RETURNS integer LANGUAGE plpgsql SECURITY INVOKER
SET search_path = pg_catalog, extensions
AS $function$
DECLARE
  target_url text;
  worker_secret text;
  protection_secret text;
  response extensions.http_response;
BEGIN
  IF target_environment NOT IN ('preview', 'production') OR target_environment IS NULL THEN
    RAISE EXCEPTION 'Invalid enquiry recovery environment';
  END IF;
  SELECT decrypted_secret INTO STRICT target_url FROM vault.decrypted_secrets
    WHERE name = 'ahuja_enquiry_' || target_environment || '_url';
  SELECT decrypted_secret INTO STRICT worker_secret FROM vault.decrypted_secrets
    WHERE name = 'ahuja_enquiry_' || target_environment || '_worker';
  SELECT decrypted_secret INTO STRICT protection_secret FROM vault.decrypted_secrets
    WHERE name = 'ahuja_enquiry_vercel_protection';
  IF target_url !~ '^https://ahuja-residences-website-[a-z0-9]+-akshaypatelys-projects[.]vercel[.]app/api/internal/enquiries/process/$'
    OR length(worker_secret) < 32 OR length(protection_secret) <> 32 THEN
    RAISE EXCEPTION 'Invalid enquiry recovery configuration';
  END IF;
  -- Defaults verify HTTPS and do not follow redirects. No shared request/header queue.
  PERFORM extensions.http_reset_curlopt();
  PERFORM extensions.http_set_curlopt('CURLOPT_CONNECTTIMEOUT_MS', '10000');
  PERFORM extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS', '55000');
  SELECT * INTO response FROM extensions.http(ROW(
    'GET', target_url,
    ARRAY[ROW('Authorization', 'Bearer ' || worker_secret)::extensions.http_header,
          ROW('x-vercel-protection-bypass', protection_secret)::extensions.http_header],
    NULL, NULL
  )::extensions.http_request);
  PERFORM extensions.http_reset_curlopt();
  IF response.status <> 200 OR (response.content::jsonb ->> 'ready') IS DISTINCT FROM 'true' THEN
    RAISE EXCEPTION 'Enquiry recovery requires attention';
  END IF;
  RETURN response.status;
EXCEPTION WHEN OTHERS THEN
  PERFORM extensions.http_reset_curlopt();
  -- Job history contains no response body, headers, credentials or guest data.
  RAISE EXCEPTION 'Enquiry recovery failed; inspect private worker health';
END;
$function$;
REVOKE ALL ON FUNCTION enquiry_recovery.run(text) FROM PUBLIC;
