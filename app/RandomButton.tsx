"use client";

import { useRouter } from "next/navigation";
import { Shuffle } from "lucide-react";

export default function RandomButton() {
  const router = useRouter();

  const go = () => {
    const id = Math.floor(Math.random() * 250) + 1;
    router.push(`/shows/${id}`);
  };

  return (
    <button
      type="button"
      onClick={go}
      className="flex items-center gap-1 rounded bg-zinc-100 px-2 py-1 text-sm hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800"
    >
      <Shuffle className="size-4" aria-hidden />
      Random show
    </button>
  );
}
