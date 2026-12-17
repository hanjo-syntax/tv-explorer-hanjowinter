"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth/client";

export default function AuthStatus() {
  const {
    data: session,
    isPending,
    error: sessionError,
  } = authClient.useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [error, setError] = useState("");

  async function signOut() {
    setIsSigningOut(true);
    setError("");
    try {
      const { error } = await authClient.signOut();
      if (error) {
        setError("Abmelden fehlgeschlagen. Bitte erneut versuchen.");
        return;
      }
      // Vollständige Navigation entfernt auch bereits geladene private Seiten.
      window.location.replace("/login");
    } catch {
      setError("Abmelden fehlgeschlagen. Bitte erneut versuchen.");
    } finally {
      setIsSigningOut(false);
    }
  }

  if (isPending) return <span className="text-zinc-500">Prüfe Anmeldung…</span>;

  if (sessionError) {
    return (
      <span role="status">
        Anmeldung nicht erreichbar.{" "}
        <Link href="/login" className="underline">
          Login
        </Link>
      </span>
    );
  }

  if (!session?.user)
    return (
      <Link href="/login" className="underline">
        Login
      </Link>
    );

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="max-w-40 truncate" title={session.user.email}>
        {session.user.name || session.user.email}
      </span>
      <button
        type="button"
        onClick={signOut}
        disabled={isSigningOut}
        className="rounded border border-zinc-300 px-2 py-1 hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:hover:bg-zinc-900"
      >
        {isSigningOut ? "Abmelden…" : "Logout"}
      </button>
      {error && (
        <span role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </span>
      )}
    </div>
  );
}
