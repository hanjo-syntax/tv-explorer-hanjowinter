This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Neon Auth und persönliche Watchlists

Das Projekt verwendet das installierte `@neondatabase/auth` SDK. `/login` bietet
Anmeldung und Registrierung per E-Mail/Passwort; nach erfolgreicher Anmeldung
öffnet sich `/shows/watchlist`. Der Header zeigt den Nutzer und einen Logout.

1. Neon Auth auf demselben Branch und derselben Datenbank wie `DATABASE_URL`
   aktivieren. Die vollständige Auth URL aus **Settings → Better Auth** kopieren.
2. In `.env.local` die Werte `DATABASE_URL`, `NEON_AUTH_BASE_URL` und
   `NEON_AUTH_COOKIE_SECRET` setzen. Das Cookie-Secret mit
   `openssl rand -base64 32` erzeugen. `.env.local` wird von Git ignoriert.
3. Für die bestehende Datenbank **einmalig**
   [`db/migrations/001_watchlist_user.sql`](db/migrations/001_watchlist_user.sql)
   im Neon SQL Editor ausführen, bevor die neue Watchlist benutzt wird.
   [`db/schema.sql`](db/schema.sql) beschreibt das Zielschema für neue Installationen;
   `CREATE TABLE IF NOT EXISTS` migriert keine vorhandene Tabelle.
4. `npm run dev` starten. Ein Konto unter `/login` erstellen und anmelden.
   Falls Neon E-Mail-Verifizierung verlangt, zuerst die E-Mail bestätigen.

Alte Watchlist-Zeilen bleiben ohne Besitzer erhalten und werden keinem Nutzer
angezeigt. Neue Einträge benötigen eine `user_id`. Nach gezielter Zuordnung der
Altbestände an die passende ID aus `neon_auth.user` kann die Umstellung mit
folgenden Befehlen abgeschlossen werden:

```sql
ALTER TABLE public.watchlist VALIDATE CONSTRAINT watchlist_owner_required;
ALTER TABLE public.watchlist ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE public.watchlist DROP CONSTRAINT watchlist_owner_required;
```

Der eindeutige Schlüssel ist jetzt `(user_id, show_id)`: dieselbe Serie kann
mehreren Nutzern gehören.

Jeder Lese- und Schreibzugriff ermittelt die Session auf dem Server. Die Nutzer-ID
wird nie aus Formularfeldern übernommen. Die Autorisierung erfolgt in der
Anwendung; es werden keine eigenen RLS-Regeln oder Auth-Tabellen angelegt.

Für Vercel dieselben drei Env-Variablen für die jeweiligen Umgebungen setzen und
die App-Domain bei Neon als Trusted Domain eintragen. Als Build Command genügt
`npm run build`. `npm run seed` überspringt Produktion und läuft sonst nur mit
expliziter `SEED_USER_ID` eines vorhandenen Testnutzers; für einen lokalen Seed
kann man `node --env-file=.env.local --import tsx scripts/seed.ts` verwenden.

Manueller Funktionstest nach der Migration:

- Abgemeldet `/shows/watchlist` öffnen: Weiterleitung nach `/login`.
- Nutzer A meldet sich an, speichert eine Serie und lädt die Seite neu.
- Nutzer A meldet sich ab; Nutzer B sieht eine leere eigene Liste.
- Nutzer B speichert dieselbe Serie und entfernt sie wieder. Bei A bleibt sie erhalten.
- Ein falsches Passwort zeigt einen Fehler; Logout entfernt die Anmeldung im Header.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
