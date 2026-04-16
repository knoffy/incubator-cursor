-- Incubator Cursor-native: governance approvals (Neon Postgres)

CREATE TABLE IF NOT EXISTS approvals (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title         text NOT NULL,
  description   text,
  requested_by  text NOT NULL DEFAULT 'atlas',
  status        text NOT NULL DEFAULT 'pending',
  created_at    timestamptz NOT NULL DEFAULT now(),
  resolved_at   timestamptz
);

CREATE INDEX IF NOT EXISTS idx_approvals_status_created
  ON approvals (status, created_at DESC);

COMMENT ON TABLE approvals IS 'Board governance approvals; UI + Cursor read/write';
