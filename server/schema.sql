CREATE TABLE IF NOT EXISTS hub_users (
 id uuid PRIMARY KEY, username text UNIQUE NOT NULL, password_hash text NOT NULL, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS hub_sessions (
 token_hash text PRIMARY KEY, user_id uuid NOT NULL REFERENCES hub_users(id) ON DELETE CASCADE, expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS hub_sessions_expiry ON hub_sessions(expires_at);
CREATE TABLE IF NOT EXISTS hub_snapshots (
 user_id uuid PRIMARY KEY REFERENCES hub_users(id) ON DELETE CASCADE, revision integer NOT NULL DEFAULT 0, data jsonb, updated_at timestamptz NOT NULL DEFAULT now()
);
