/**
 * Bootstrap VOCI superadmin and seed data in Supabase.
 * Requires SUPABASE_SERVICE_ROLE_KEY in .env.local (Supabase → Settings → API).
 *
 * Usage: npm run setup:admin
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

const ADMIN_EMAIL = "vociglobal@gmail.com";
const ADMIN_PASSWORD = process.env.VOCI_ADMIN_PASSWORD ?? "@VociGlobal1723";
const ADMIN_NAME = "VOCI Super Admin";
const COHORT_ID = "b0000000-0000-4000-8000-000000000001";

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
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SECRET_KEY;
const anonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "\nMissing Supabase credentials.\n" +
      "Add SUPABASE_SERVICE_ROLE_KEY or SUPABASE_SECRET_KEY to .env.local from Supabase → Project Settings → API → Secret key.\n"
  );
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function findUserByEmail(email) {
  let page = 1;
  while (page <= 10) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const match = data.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
    if (match) return match;
    if (data.users.length < 200) break;
    page += 1;
  }
  return null;
}

async function ensureSeedData() {
  const { count: cohortCount, error: cohortError } = await admin
    .from("cohorts")
    .select("*", { count: "exact", head: true });
  if (cohortError) {
    console.warn("Could not check cohorts:", cohortError.message);
    console.warn("Run supabase/migrations/*.sql in the Supabase SQL editor if tables are missing.");
    return;
  }
  if ((cohortCount ?? 0) > 0) return;

  const { error: chapterError } = await admin.from("chapters").upsert({
    id: "a0000000-0000-4000-8000-000000000001",
    name: "MUT Campus",
    institution: "Murang'a University of Technology",
    location: "Murang'a, Kenya",
  });
  if (chapterError) console.warn("Chapter seed:", chapterError.message);

  const { error: cohortSeedError } = await admin.from("cohorts").upsert({
    id: COHORT_ID,
    chapter_id: "a0000000-0000-4000-8000-000000000001",
    name: "Cohort 1 — Foundation Phase",
    slug: "mut-cohort-1",
    start_date: "2026-01-15",
    end_date: "2026-03-28",
    is_active: true,
  });
  if (cohortSeedError) console.warn("Cohort seed:", cohortSeedError.message);

  const hubs = [
    ["business", "Business & Entrepreneurship", "💼", "Marketplace leadership and ethical enterprise"],
    ["creative", "Creative & Innovation", "🎨", "Creative communication and innovation"],
    ["advocacy", "Community Advocacy", "🌍", "Community impact and advocacy"],
    ["governance", "Governance & Policy", "🏛️", "Policy, governance, and civic leadership"],
  ];
  for (const [slug, name, icon, description] of hubs) {
    await admin.from("hubs").upsert({ slug, name, icon, description }, { onConflict: "slug" });
  }
  console.log("Seeded default cohort and hubs.");
}

async function main() {
  console.log("Bootstrapping VOCI superadmin…");

  await ensureSeedData();

  let user = await findUserByEmail(ADMIN_EMAIL);

  if (user) {
    const { data, error } = await admin.auth.admin.updateUserById(user.id, {
      password: ADMIN_PASSWORD,
      email_confirm: true,
      user_metadata: { full_name: ADMIN_NAME, role: "founder" },
    });
    if (error) throw error;
    user = data.user;
    console.log("Updated existing user and confirmed email.");
  } else {
    const { data, error } = await admin.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
      user_metadata: { full_name: ADMIN_NAME, role: "founder" },
    });
    if (error) throw error;
    user = data.user;
    console.log("Created superadmin user.");
  }

  const { error: profileError } = await admin.from("profiles").upsert({
    id: user.id,
    email: ADMIN_EMAIL,
    full_name: ADMIN_NAME,
    role: "founder",
  });
  if (profileError) throw profileError;

  const { error: membershipError } = await admin.from("memberships").upsert({
    user_id: user.id,
    cohort_id: COHORT_ID,
    status: "active",
  });
  if (membershipError && !membershipError.message.includes("duplicate")) {
    console.warn("Membership:", membershipError.message);
  }

  if (anonKey) {
    const anon = createClient(url, anonKey);
    const { error: loginError } = await anon.auth.signInWithPassword({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
    });
    if (loginError) {
      console.warn("Login verification failed:", loginError.message);
    } else {
      console.log("Login verified successfully.");
    }
  }

  console.log("\nSuperadmin ready:");
  console.log(`  Email:    ${ADMIN_EMAIL}`);
  console.log(`  Role:     founder (superadmin)`);
  console.log(`  Admin UI: /admin/members`);
}

main().catch((err) => {
  console.error("\nBootstrap failed:", err.message ?? err);
  process.exit(1);
});
