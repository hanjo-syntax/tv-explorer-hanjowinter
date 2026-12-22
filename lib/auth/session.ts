import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "./server";

// React cache dedupliziert nur innerhalb eines Renderdurchlaufs, nie zwischen Nutzern.
export const getCurrentUser = cache(async () => {
  // Den SDK-Aufruf erst beim echten Request starten, nicht beim Prerendering.
  await connection();
  const { data: session, error } = await auth.getSession({
    query: { disableCookieCache: "true" },
  });
  if (error) throw new Error("Die Anmeldung konnte nicht geprüft werden.");
  return session?.user ?? null;
});

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
