/**
 * Apply pending Supabase migrations (002–005) via direct Postgres connection.
 * Set SUPABASE_DB_URL or DATABASE_URL in .env.local (Supabase → Settings → Database → Connection string).
 * Usage: npm run setup:migrations
 */
import { readFileSync, existsSync, readdirSync } from "fs";
import { resolve } from "path";

function loadEnvFile(filename) {
  const path = resolve(process.cwd(), filename);
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile(".env.local");
loadEnvFile(".env");

const dbUrl = process.env.SUPABASE_DB_URL ?? process.env.DATABASE_URL;

async function main() {
  if (!dbUrl) {
    console.error(
      "Missing SUPABASE_DB_URL or DATABASE_URL.\n" +
        "Copy the Postgres connection string from Supabase → Project Settings → Database,\n" +
        "or paste supabase/migrations/*.sql (002–005) into the SQL Editor manually."
    );
    process.exit(1);
  }

  let pg;
  try {
    pg = (await import("postgres")).default;
  } catch {
    console.error("Run: npm install postgres");
    process.exit(1);
  }

  const sql = pg(dbUrl);
  const dir = resolve(process.cwd(), "supabase/migrations");
  const files = readdirSync(dir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const content = readFileSync(resolve(dir, file), "utf8");
    try {
      await sql.unsafe(content);
      console.log(`Applied: ${file}`);
    } catch (err) {
      console.warn(`${file}: ${err.message}`);
    }
  }

  await sql.end();
  console.log("\nMigrations complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
