"use client";

export default function WatchlistError({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <h1 className="mb-2 text-2xl font-semibold">Watchlist nicht verfügbar</h1>
      <p className="mb-4">
        Deine Watchlist konnte gerade nicht geladen werden. Bitte versuche es
        erneut.
      </p>
      <button onClick={reset} className="rounded border px-3 py-2">
        Erneut versuchen
      </button>
    </main>
  );
}
