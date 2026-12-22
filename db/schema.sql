-- Zielschema für neue Installationen. Bestehende Tabellen: migrations/001_watchlist_user.sql.
CREATE TABLE IF NOT EXISTS public.watchlist (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  show_id INTEGER NOT NULL,
  user_id TEXT NOT NULL,
  CONSTRAINT watchlist_user_show_key UNIQUE (user_id, show_id)
);
