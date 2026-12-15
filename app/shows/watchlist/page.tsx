import Link from "next/link";
import { Suspense } from "react";
import { revalidatePath } from "next/cache";
import { connection } from "next/server";
import { Trash2 } from "lucide-react";
import { getWatchlist, removeFromWatchlist } from "../watchlist-store";

async function removeShow(name: string) {
  "use server";
  await removeFromWatchlist(name);
  revalidatePath("/shows");
  revalidatePath("/shows/watchlist");
}

// Der Speicher ändert sich zur Laufzeit -> nicht in die statische Hülle prerendern.
async function WatchlistItems() {
  await connection();
  const watchlist = await getWatchlist();

  if (!watchlist.length) return <p>empty</p>;

  return (
    <ul className="space-y-2">
      {watchlist.map(({ name, showId }) => (
        <li key={showId} className="flex items-center gap-3">
          <Link href={`/shows/${showId}`} className="underline">
            {name}
          </Link>
          <form action={removeShow.bind(null, name)}>
            <button
              type="submit"
              aria-label={`${name} entfernen`}
              className="flex items-center gap-1 rounded bg-zinc-100 px-2 py-1 text-sm hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800"
            >
              <Trash2 className="size-4" aria-hidden />
              Entfernen
            </button>
          </form>
        </li>
      ))}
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
