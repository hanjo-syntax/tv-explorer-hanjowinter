import "server-only";
import { neon } from "@neondatabase/serverless";
import { requireUser } from "@/lib/auth/session";

const sql = neon(process.env.DATABASE_URL!);

export type WatchlistItem = { name: string; showId: number };

export async function getWatchlist(): Promise<WatchlistItem[]> {
  const user = await requireUser();
  const rows =
    await sql`SELECT name, show_id FROM watchlist WHERE user_id = ${user.id} ORDER BY id`;
  return rows.map((r) => ({
    name: r.name as string,
    showId: r.show_id as number,
  }));
}

export async function addToWatchlist(showId: number, name: string) {
  const user = await requireUser();
  if (
    !Number.isSafeInteger(showId) ||
    showId <= 0 ||
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 500
  ) {
    throw new Error("Ungültige Serie.");
  }
  await sql`INSERT INTO watchlist (user_id, show_id, name) VALUES (${user.id}, ${showId}, ${name.trim()}) ON CONFLICT (user_id, show_id) DO NOTHING`;
}

export async function removeFromWatchlist(showId: number) {
  const user = await requireUser();
  if (!Number.isSafeInteger(showId) || showId <= 0)
    throw new Error("Ungültige Serie.");
  await sql`DELETE FROM watchlist WHERE user_id = ${user.id} AND show_id = ${showId}`;
}
