-- Apply explicitly to an isolated enquiry database, never through Payload/CMS migrations.
-- The runtime needs table DML only; keep schema ownership with the migration identity.
CREATE SCHEMA IF NOT EXISTS enquiry;
REVOKE ALL ON SCHEMA enquiry FROM PUBLIC;
CREATE TABLE IF NOT EXISTS enquiry.requests (
  idempotency_key uuid PRIMARY KEY,
  reference text NOT NULL UNIQUE,
  payload_hash text NOT NULL,
  plan_hash text NOT NULL,
  -- JSON (not JSONB) retains object order used by immutable plan fingerprints.
  plan json NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS enquiry.tasks (
  reference text NOT NULL REFERENCES enquiry.requests(reference) ON DELETE CASCADE,
  task_id text NOT NULL,
  fingerprint text NOT NULL,
  state text NOT NULL DEFAULT 'pending' CHECK (state IN ('pending','in_flight','accepted','rejected','unknown')),
  retryable boolean NOT NULL DEFAULT false,
  retry_at timestamptz,
  receipt text,
  maintenance_pending boolean NOT NULL DEFAULT false,
  claimed_at timestamptz,
  PRIMARY KEY (reference, task_id)
);
REVOKE ALL ON ALL TABLES IN SCHEMA enquiry FROM PUBLIC;
CREATE INDEX IF NOT EXISTS enquiry_requests_expiry ON enquiry.requests(expires_at);
ALTER TABLE enquiry.tasks ADD COLUMN IF NOT EXISTS claimed_at timestamptz;

-- Only the migration owner writes this binding; hosted runtimes must match it.
CREATE TABLE IF NOT EXISTS enquiry.configuration (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  schema_version integer NOT NULL CHECK (schema_version=1),
  project_id text NOT NULL,
  environment text NOT NULL CHECK (environment IN ('preview','production')),
  notice_version text NOT NULL,
  retention_days integer NOT NULL CHECK (retention_days BETWEEN 1 AND 365)
);
CREATE TABLE IF NOT EXISTS enquiry.worker_status (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  completed_at timestamptz NOT NULL
);
REVOKE ALL ON enquiry.configuration,enquiry.worker_status FROM PUBLIC;
