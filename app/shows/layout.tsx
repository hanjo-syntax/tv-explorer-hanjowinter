import Link from "next/link";
import { Bookmark, LayoutGrid } from "lucide-react";

export default function ShowsLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <nav className="mx-auto flex w-full max-w-5xl gap-2 px-6 pt-4 text-sm">
        <Link href="/shows" className="flex items-center gap-1 underline">
          <LayoutGrid className="size-4" aria-hidden />
          All
        </Link>
        <span>·</span>
        <Link href="/shows/watchlist" className="flex items-center gap-1 underline">
          <Bookmark className="size-4" aria-hidden />
          Watchlist
        </Link>
      </nav>
      {children}
    </section>
  );
}
