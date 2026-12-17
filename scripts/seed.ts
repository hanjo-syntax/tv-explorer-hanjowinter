// FYI:
// This script is used to seed the database with initial data.
// It should be run only once, and only in a development environment.
// If you run this script in production, it will exit immediately without making any changes to the database.
import { neon } from "@neondatabase/serverless";

async function runSeed() {
  if (process.env.VERCEL_ENV === "production") return;

  const userId = process.env.SEED_USER_ID;
  if (!userId) {
    console.log("Seed übersprungen: SEED_USER_ID ist nicht gesetzt.");
    return;
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL EMPTY");
  const sql = neon(databaseUrl);
  await sql`INSERT INTO watchlist (user_id, name, show_id) VALUES (${userId}, 'Under the Dome', 1) ON CONFLICT (user_id, show_id) DO NOTHING`;
}

runSeed().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

//TODO: Add more seed data as needed.
// SCENARIOS FOR ADDITIVE SEED DATA:
// 1. Add more shows to the watchlist table.
// 2. Add more users to the users table.
// 3. CONNECT watchlist items to users
// SCENARIONS FOR RESETTING SEED DATA:
// 1. Delete all data from the watchlist table.
// 2. Delete all data from the users table. (Only safe to do on a development environment.)
// 3. Reset the auto-incrementing primary key for the watchlist table.
// 4. Reset the auto-incrementing primary key for the users table.

// TODO: Prevent schema drift by managing schema changes with versioned migrations.
// Neon (PostgreSQL) supports adding and dropping columns via ALTER TABLE.
// Adding columns requires considering existing data, defaults, and constraints.
// Dropping a column removes its data and may be blocked by dependencies.
// Update application code before dropping columns it still uses.
// Apply migrations consistently across development, preview, and production.
