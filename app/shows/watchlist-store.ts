import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export type WatchlistItem = { name: string; showId: number };

export async function getWatchlist(): Promise<WatchlistItem[]> {
  const rows = await sql`SELECT name, show_id FROM watchlist ORDER BY id`;
  return rows.map((r) => ({ name: r.name as string, showId: r.show_id as number }));
}

export async function addToWatchlist(showId: number, name: string) {
  await sql`INSERT INTO watchlist (show_id, name) VALUES (${showId}, ${name}) ON CONFLICT (name) DO NOTHING`;
}

export async function removeFromWatchlist(name: string) {
  await sql`DELETE FROM watchlist WHERE name = ${name}`;
}
