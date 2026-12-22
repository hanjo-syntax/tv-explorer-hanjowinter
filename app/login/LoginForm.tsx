"use client";

import { useState, type FormEvent } from "react";
import { isAuthApiError } from "@neondatabase/auth/next";
import { authClient } from "@/lib/auth/client";

export default function LoginForm() {
  const [register, setRegister] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    setPending(true);
    setError("");
    setNotice("");

    try {
      const result = register
        ? await authClient.signUp.email({
            email,
            password,
            name: String(formData.get("name") ?? "").trim(),
          })
        : await authClient.signIn.email({ email, password });

      if (result.error) {
        setError(
          result.error.code === "INVALID_EMAIL_OR_PASSWORD"
            ? "E-Mail oder Passwort ist falsch."
            : result.error.message ||
                "Anmeldung fehlgeschlagen. Bitte erneut versuchen.",
        );
        return;
      }

      // Bei aktivierter E-Mail-Verifizierung erzeugt die Registrierung noch keine Session.
      const { data: session, error: sessionError } =
        await authClient.getSession();
      if (sessionError) {
        setError(
          "Deine Sitzung konnte nicht geladen werden. Bitte erneut anmelden.",
        );
        return;
      }
      if (!session?.user) {
        if (register) {
          setRegister(false);
          setNotice(
            "Konto erstellt. Falls eine E-Mail-Bestätigung verlangt wird, bestätige zuerst deine E-Mail und melde dich danach an.",
          );
        } else {
          setError("Es wurde keine Sitzung erstellt. Bitte erneut anmelden.");
        }
        return;
      }
      window.location.replace("/shows/watchlist");
    } catch (error) {
      // Das installierte SDK wirft normalisierte API-Fehler, z. B. invalid_credentials.
      setError(
        isAuthApiError(error)
          ? error.code === "invalid_credentials" ||
            error.code === "INVALID_EMAIL_OR_PASSWORD"
            ? "E-Mail oder Passwort ist falsch."
            : error.message
          : "Der Anmeldedienst ist nicht erreichbar. Bitte versuche es erneut.",
      );
    } finally {
      setPending(false);
    }
  }

  const inputClass =
    "w-full rounded border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-700";

  return (
    <form onSubmit={submit} className="space-y-4" aria-busy={pending}>
      {register && (
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            disabled={pending}
            className={inputClass}
          />
        </div>
      )}
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          E-Mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={pending}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium">
          Passwort
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={register ? "new-password" : "current-password"}
          minLength={register ? 8 : undefined}
          required
          disabled={pending}
          className={inputClass}
        />
        {register && (
          <p className="mt-1 text-xs text-zinc-500">Mindestens 8 Zeichen.</p>
        )}
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="text-sm">
          {notice}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        {pending ? "Bitte warten…" : register ? "Konto erstellen" : "Anmelden"}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          setRegister(!register);
          setError("");
          setNotice("");
        }}
        className="text-sm underline disabled:opacity-50"
      >
        {register
          ? "Bereits ein Konto? Anmelden"
          : "Noch kein Konto? Registrieren"}
      </button>
    </form>
  );
}
