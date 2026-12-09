import Link from "next/link";

export default function ShowNotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <h1 className="text-2xl font-semibold">Serie nicht gefunden 😕</h1>
      <p className="mt-2">Zu dieser ID gibt es leider keine Serie.</p>
      <Link href="/shows" className="mt-4 inline-block underline">
        ← Zurück zur Liste
      </Link>
    </main>
  );
}
