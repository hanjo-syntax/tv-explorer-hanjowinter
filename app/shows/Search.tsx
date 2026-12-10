"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function Search() {
  const router = useRouter();
  const q = useSearchParams().get("q") ?? "";

  return (
    <input
      defaultValue={q}
      onChange={(e) =>
        router.push(`/shows?q=${encodeURIComponent(e.target.value)}`)
      }
      placeholder="Search…"
      aria-label="Serien suchen"
      className="mb-4 w-full rounded border border-zinc-200 bg-transparent px-3 py-2 text-sm dark:border-zinc-800"
    />
  );
}
