import Link from "next/link";
import { revalidatePath } from "next/cache";
import { Suspense } from "react";
import { BookmarkCheck, BookmarkPlus, ImageOff } from "lucide-react";
import LikeButton from "./LikeButton";
import Search from "./Search";
import { addToWatchlist, getWatchlist } from "./watchlist-store";
import { getCurrentUser } from "@/lib/auth/session";

type Show = { id: number; name: string; image: { medium: string } | null };

async function addShow(showId: number, name: string) {
  "use server";
  await addToWatchlist(showId, name);
  revalidatePath("/shows"); // Seite nach der Änderung neu rendern lassen
  revalidatePath("/shows/watchlist");
}

async function ShowList({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams; // ?q=breaking
  const user = await getCurrentUser();
  const watchlist = user ? await getWatchlist() : [];

  // Künstliche Verzögerung, damit der Suspense-Platzhalter sichtbar wird.
  await new Promise((resolve) => setTimeout(resolve, 1000));

  let shows: Show[];
  if (q) {
    const res = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q)}`,
    );
    const data: { show: Show }[] = await res.json(); // [{ score, show }, ...]
    shows = data.map((d) => d.show);
  } else {
    const res = await fetch("https://api.tvmaze.com/shows?page=0");
    shows = ((await res.json()) as Show[]).slice(0, 24);
  }

  return (
    <>
      <p className="mb-4 text-sm">
        {user ? (
          `Watchlist: ${watchlist.map((item) => item.name).join(", ") || "noch leer"}`
        ) : (
          <Link href="/login" className="underline">
            Anmelden, um deine Watchlist zu nutzen
          </Link>
        )}
      </p>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {shows.map((show) => (
          <li
            key={show.id}
            className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800"
          >
            <Link
              href={`/shows/${show.id}`}
              className="block transition hover:opacity-90"
            >
              {show.image ? (
                <img
                  src={show.image.medium}
                  alt={show.name}
                  className="aspect-[2/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] w-full flex-col items-center gap-2 justify-center bg-zinc-100 text-sm text-zinc-500 dark:bg-zinc-900">
                  <ImageOff className="size-8" aria-hidden />
                  Kein Bild
                </div>
              )}
              <span className="block p-2 text-sm font-medium">{show.name}</span>
            </Link>
            <div className="flex flex-wrap gap-2 p-2 pt-0">
              <LikeButton showName={show.name} />
              {user ? (
                <form action={addShow.bind(null, show.id, show.name)}>
                  <button
                    type="submit"
                    className="flex items-center gap-1 rounded bg-zinc-100 px-2 py-1 text-sm hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800"
                  >
                    {watchlist.some((item) => item.showId === show.id) ? (
                      <BookmarkCheck className="size-4" aria-hidden />
                    ) : (
                      <BookmarkPlus className="size-4" aria-hidden />
                    )}
                    Watchlist
                  </button>
                </form>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-1 rounded bg-zinc-100 px-2 py-1 text-sm hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800"
                >
                  <BookmarkPlus className="size-4" aria-hidden />
                  Watchlist
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

// Platzhalter: eine Reihe leerer Karten im gleichen Raster wie die echte Liste.
function ShowListSkeleton() {
  return (
    <ul
      className="grid animate-pulse grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
      aria-busy="true"
      aria-label="Serien werden geladen"
    >
      {Array.from({ length: 4 }, (_, i) => (
        <li
          key={i}
          className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800"
        >
          <div className="aspect-[2/3] w-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="m-2 h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="m-2 mt-4 h-7 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
        </li>
      ))}
    </ul>
  );
}

export default function ShowsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <h1 className="mb-4 text-2xl font-semibold">Serien</h1>
      {/* eigenes Suspense, damit das Feld beim Neuladen der Liste stehen bleibt */}
      <Suspense>
        <Search />
      </Suspense>
      <Suspense fallback={<ShowListSkeleton />}>
        <ShowList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
