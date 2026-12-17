import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-md px-6 py-12">
      <h1 className="text-2xl font-semibold">Deine persönliche Watchlist</h1>
      <p className="mb-6 mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Melde dich an, um Serien zu speichern und deine Watchlist zu öffnen.
      </p>
      <LoginForm />
    </main>
  );
}
