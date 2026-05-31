/**
 * Production setup: storage buckets, seed data, optional SQL migrations.
 * Usage: npm run setup:production
 */
import { createClient } from "@supabase/supabase-js";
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

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SECRET_KEY;
const dbUrl = process.env.DATABASE_URL ?? process.env.SUPABASE_DB_URL;

if (!url || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const COHORT_ID = "b0000000-0000-4000-8000-000000000001";
const BUCKETS = [
  { id: "gallery", public: true },
  { id: "partner-logos", public: true },
  { id: "submissions", public: true },
  { id: "avatars", public: true },
];

async function ensureBuckets() {
  const { data: existing } = await admin.storage.listBuckets();
  const names = new Set((existing ?? []).map((b) => b.name));
  for (const bucket of BUCKETS) {
    if (names.has(bucket.id)) {
      console.log(`Bucket exists: ${bucket.id}`);
      continue;
    }
    const { error } = await admin.storage.createBucket(bucket.id, {
      public: bucket.public,
      fileSizeLimit: 10 * 1024 * 1024,
    });
    if (error) console.warn(`Bucket ${bucket.id}:`, error.message);
    else console.log(`Created bucket: ${bucket.id}`);
  }
}

async function seedOperationalData() {
  const { count: sessionCount } = await admin
    .from("sessions")
    .select("*", { count: "exact", head: true });
  if ((sessionCount ?? 0) === 0) {
    const { error } = await admin.from("sessions").insert([
      {
        cohort_id: COHORT_ID,
        title: "Session 1 — Know Yourself Early",
        description: "Foundation for influence and self-awareness",
        pillar: "Identity & Purpose",
        session_type: "primary",
        starts_at: new Date(Date.now() + 7 * 86400000).toISOString(),
        meet_url: "https://meet.google.com/voci-session-1",
      },
      {
        cohort_id: COHORT_ID,
        title: "Session 2 — Voice & Communication",
        description: "Developing your authentic voice",
        pillar: "Communication",
        session_type: "primary",
        starts_at: new Date(Date.now() + 14 * 86400000).toISOString(),
      },
    ]);
    if (error) console.warn("Session seed:", error.message);
    else console.log("Seeded sample sessions.");
  }

  const { count: assignmentCount } = await admin
    .from("assignments")
    .select("*", { count: "exact", head: true });
  if ((assignmentCount ?? 0) === 0) {
    const { error } = await admin.from("assignments").insert([
      {
        cohort_id: COHORT_ID,
        title: "Personal Leadership Statement",
        description: "Write a 200-word statement on your leadership vision.",
        due_at: new Date(Date.now() + 10 * 86400000).toISOString(),
      },
      {
        cohort_id: COHORT_ID,
        title: "Voice Recording — 60 Second Pitch",
        description: "Record and upload a 60-second pitch about your sphere of influence.",
        due_at: new Date(Date.now() + 17 * 86400000).toISOString(),
      },
    ]);
    if (error) console.warn("Assignment seed:", error.message);
    else console.log("Seeded sample assignments.");
  }
}

async function runSqlMigrations() {
  if (!dbUrl) {
    console.log(
      "\nSkipping SQL migrations (set DATABASE_URL or SUPABASE_DB_URL to apply automatically)."
    );
    console.log("Run supabase/migrations/002–005 in Supabase SQL Editor if not applied yet.");
    return;
  }

  let pg;
  try {
    pg = (await import("postgres")).default;
  } catch {
    console.warn("Install postgres package for automatic migrations: npm install postgres");
    return;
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
      console.warn(`${file}:`, err.message);
    }
  }
  await sql.end();
}

async function main() {
  console.log("Setting up VOCI production…\n");
  await ensureBuckets();
  await seedOperationalData();
  await runSqlMigrations();
  console.log("\nProduction setup complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
