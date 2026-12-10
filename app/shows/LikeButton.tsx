"use client";

import { useState } from "react";
import { Heart } from "lucide-react";

// Kleine Client-Island: nur der Button braucht State + onClick,
// der Rest der Karte (und der Seite) bleibt Server-gerendert.
export default function LikeButton({ showName }: { showName: string }) {
  const [liked, setLiked] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setLiked((prev) => !prev)}
      aria-pressed={liked}
      aria-label={`${showName} ${liked ? "nicht mehr mögen" : "mögen"}`}
      className={`flex items-center gap-1 rounded px-2 py-1 text-sm transition ${
        liked
          ? "bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300"
          : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800"
      }`}
    >
      <Heart className={`size-4 ${liked ? "fill-current" : ""}`} aria-hidden />
      {liked ? "Geliked" : "Like"}
    </button>
  );
}
