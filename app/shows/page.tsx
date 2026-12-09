import Link from "next/link";
import { Suspense } from "react";
import LikeButton from "./LikeButton";

type Show = { id: number; name: string; image: { medium: string } | null };

async function ShowList() {
  const res = await fetch("https://api.tvmaze.com/shows?page=0");
  const shows: Show[] = await res.json(); // dieser Endpoint liefert ein Array

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      {shows.map((show) => (
        <li
          key={show.id}
          className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800"
        >
          <Link href={`/shows/${show.id}`} className="block transition hover:opacity-90">
            {show.image ? (
              <img
                src={show.image.medium}
                alt={show.name}
                className="aspect-[2/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[2/3] w-full items-center justify-center bg-zinc-100 text-sm text-zinc-500 dark:bg-zinc-900">
                Kein Bild
              </div>
            )}
            <span className="block p-2 text-sm font-medium">{show.name}</span>
          </Link>
          <div className="flex gap-2 p-2 pt-0">
            <LikeButton showName={show.name} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ShowsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <h1 className="mb-4 text-2xl font-semibold">Serien</h1>
      <Suspense fallback={<p>Lade Serien…</p>}>
        <ShowList />
      </Suspense>
    </main>
  );
}
