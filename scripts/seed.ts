// FYI:
// This script is used to seed the database with initial data.
// It should be run only once, and only in a development environment.
// If you run this script in production, it will exit immediately without making any changes to the database.
if (process.env.VERCEL_ENV === "production") process.exit(0);

await sql`INSERT INTO watchlist (name) VALUES ('Breaking Bad') ON CONFLICT DO NOTHING`;