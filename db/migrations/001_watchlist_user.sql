BEGIN;

ALTER TABLE public.watchlist ADD COLUMN user_id TEXT;

-- Eine Serie darf von mehreren Nutzern gespeichert werden.
ALTER TABLE public.watchlist DROP CONSTRAINT IF EXISTS watchlist_name_key;
ALTER TABLE public.watchlist
  ADD CONSTRAINT watchlist_user_show_key UNIQUE (user_id, show_id);

-- Bestehende NULL-Werte bleiben zunächst erlaubt; neue/aktualisierte Zeilen
-- müssen bereits einen Besitzer haben. Kein automatisches Zuweisen alter Daten.
ALTER TABLE public.watchlist
  ADD CONSTRAINT watchlist_owner_required CHECK (user_id IS NOT NULL) NOT VALID;

COMMIT;