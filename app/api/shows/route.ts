export async function GET() {
  const res = await fetch("https://api.tvmaze.com/shows?page=0");

  if (!res.ok) {
    return Response.json({ error: "TVMaze nicht erreichbar" }, { status: 502 });
  }

  const shows: { name: string }[] = await res.json();
  return Response.json(shows.slice(0, 24).map((show) => show.name));
}
