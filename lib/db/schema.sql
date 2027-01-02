CREATE TABLE IF NOT EXISTS snippets (
  id text PRIMARY KEY,
  title text NOT NULL,
  code text NOT NULL,
  description text,
  language text NOT NULL DEFAULT 'text',
  tag text NOT NULL DEFAULT 'utils',
  created_at timestamptz NOT NULL DEFAULT now()
);
