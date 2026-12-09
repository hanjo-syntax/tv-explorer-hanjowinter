import Link from "next/link";
import { Suspense } from "react";

type Show = {
  id: number;
  name: string;
  genres: string[];
  premiered: string | null;
  rating: { average: number | null };
  image: { medium: string } | null;
};

async function ShowContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; // im App Router ist params ein Promise -> await
  const res = await fetch(`https://api.tvmaze.com/shows/${id}`);

  if (!res.ok) {
    return (
      <div>
        <h1 className="text-2xl font-semibold">Serie nicht gefunden</h1>
        <p className="mt-2">Zu der ID „{id}“ gibt es leider keine Serie.</p>
        <Link href="/shows" className="mt-4 inline-block underline">
          ← Zurück zur Liste
        </Link>
      </div>
    );
  }

  const show: Show = await res.json();

  return (
    <article>
      <h1 className="mb-4 text-2xl font-semibold">
        {show.name} (#{show.id})
      </h1>
      {show.image && <img src={show.image.medium} alt={show.name} className="mb-4" />}
      <p>Genres: {show.genres.join(", ") || "—"}</p>
      <p>
        Premiered: {show.premiered ?? "—"} · Rating: {show.rating.average ?? "—"}
      </p>
    </article>
  );
}

export default function ShowDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <Suspense fallback={<p>Lade Serie…</p>}>
        <ShowContent params={params} />
      </Suspense>
    </main>
  );
}
