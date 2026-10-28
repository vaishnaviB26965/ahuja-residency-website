-- Explicit owner operation in oeomkitthcqjrhywpiay / postgres.
-- Reuse Reservations' delegated send-only connection; no new OAuth scopes or Vault SELECT.
DO $check$
BEGIN
  IF current_database() <> 'postgres' OR NOT EXISTS (
    SELECT 1 FROM vault.decrypted_secrets WHERE name='ahuja_staging_microsoft'
      AND decrypted_secret::jsonb->>'sender'='reservations@ahujaresidency.com'
  ) THEN RAISE EXCEPTION 'Approved Reservations connection required'; END IF;
END;
$check$;
GRANT CONNECT ON DATABASE postgres TO ahuja_enquiry_worker_prod;
GRANT USAGE ON SCHEMA enquiry_mail TO ahuja_enquiry_worker_prod;
GRANT EXECUTE ON FUNCTION enquiry_mail.staging_connection(),enquiry_mail.save_staging_connection(text,jsonb)
  TO ahuja_enquiry_worker_prod;
