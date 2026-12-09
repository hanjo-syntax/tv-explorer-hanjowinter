import { notFound } from "next/navigation";

type Show = {
  id: number;
  name: string;
  genres: string[];
  premiered: string | null;
  rating: { average: number | null };
  image: { medium: string } | null;
};

export default async function ShowDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // im App Router ist params ein Promise -> await
  const res = await fetch(`https://api.tvmaze.com/shows/${id}`);

  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`TVMaze antwortete mit Status ${res.status}`);

  const show: Show = await res.json();

  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <article>
        <h1 className="mb-4 text-2xl font-semibold">
          {show.name} (#{show.id})
        </h1>
        {show.image && (
          <img src={show.image.medium} alt={show.name} className="mb-4" />
        )}
        <p>Genres: {show.genres.join(", ") || "—"}</p>
        <p>
          Premiered: {show.premiered ?? "—"} · Rating:{" "}
          {show.rating.average ?? "—"}
        </p>
      </article>
    </main>
  );
}
