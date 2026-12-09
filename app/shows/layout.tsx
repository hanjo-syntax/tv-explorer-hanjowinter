import Link from "next/link";

export default function ShowsLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <nav className="mx-auto flex w-full max-w-5xl gap-2 px-6 pt-4 text-sm">
        <Link href="/shows" className="underline">
          All
        </Link>
        <span>·</span>
        <Link href="/shows/watchlist" className="underline">
          Watchlist
        </Link>
      </nav>
      {children}
    </section>
  );
}
