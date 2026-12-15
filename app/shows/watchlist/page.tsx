import { Suspense } from "react";
import { connection } from "next/server";
import { getWatchlist } from "../watchlist-store";

// Der Speicher ändert sich zur Laufzeit -> nicht in die statische Hülle prerendern.
async function WatchlistItems() {
  await connection();
  const watchlist = await getWatchlist();

  return (
    <ul className="list-disc pl-5">
      {watchlist.length ? (
        watchlist.map((name) => <li key={name}>{name}</li>)
      ) : (
        <li>empty</li>
      )}
    </ul>
  );
}

export default function WatchlistPage() {
  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <h1 className="mb-4 text-2xl font-semibold">Watchlist</h1>
      <Suspense fallback={<p>Lade Watchlist…</p>}>
        <WatchlistItems />
      </Suspense>
    </main>
  );
}
