import { redirect } from "next/navigation";

// Die Startseite zeigt keine eigene Liste, sondern leitet auf /shows weiter.
export default function Home() {
  redirect("/shows");
}
