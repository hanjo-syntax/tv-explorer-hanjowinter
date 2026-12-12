"use client"; // Error-Boundaries müssen Client-Components sein

import { RotateCcw, TriangleAlert } from "lucide-react";

export default function ShowsError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <h1 className="flex items-center gap-2 text-2xl font-semibold">
        <TriangleAlert className="size-6" aria-hidden />
        Da ist etwas schiefgelaufen
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{error.message}</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 flex items-center gap-1 rounded bg-zinc-100 px-3 py-1 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800"
      >
        <RotateCcw className="size-4" aria-hidden />
        Nochmal versuchen
      </button>
    </main>
  );
}
