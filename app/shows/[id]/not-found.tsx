import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function ShowNotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <h1 className="flex items-center gap-2 text-2xl font-semibold">
        <SearchX className="size-6" aria-hidden />
        Serie nicht gefunden
      </h1>
      <p className="mt-2">Zu dieser ID gibt es leider keine Serie.</p>
      <Link href="/shows" className="mt-4 inline-flex items-center gap-1 underline">
        <ArrowLeft className="size-4" aria-hidden />
        Zurück zur Liste
      </Link>
    </main>
  );
}
