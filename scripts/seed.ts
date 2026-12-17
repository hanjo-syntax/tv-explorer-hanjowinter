// FYI:
// This script is used to seed the database with initial data.
// It should be run only once, and only in a development environment.
// If you run this script in production, it will exit immediately without making any changes to the database.
import { neon } from "@neondatabase/serverless";

if (process.env.VERCEL_ENV === "production") process.exit(0);

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL EMPTY");
}

const sql = neon(databaseUrl);

async function runSeed() {
   await sql`INSERT INTO watchlist (name, show_id) VALUES ('Under the Dome', 1) ON CONFLICT DO NOTHING`;
}

runSeed();