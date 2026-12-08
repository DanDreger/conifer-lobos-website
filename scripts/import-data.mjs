/**
 * Import players, coaches, and games into Sanity.
 *
 * Usage:
 *   SANITY_API_TOKEN=<write-token> node scripts/import-data.mjs
 *
 * Reads import-data.json from the project root.
 * - createIfNotExists + patch/set so existing photos are never overwritten
 * - Deterministic _ids for players/coaches (derived from name)
 * - Games use the _id already in the JSON
 * - Never deletes anything
 */

import { createClient } from "@sanity/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dir = dirname(__filename);
const root = join(__dir, "..");

// --- Load env from .env.local and CLI config ------------------------------
function loadEnvLocal() {
  const env = {};
  try {
    const raw = readFileSync(join(root, ".env.local"), "utf8");
    for (const line of raw.split("\n")) {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (m) env[m[1]] = m[2].trim();
    }
  } catch {}
  return env;
}

function loadCliToken() {
  // Fall back to the token the Sanity CLI stored after `sanity login`
  const candidates = [
    join(process.env.HOME || "~", ".config", "sanity", "config.json"),
    join(process.env.HOME || "~", ".sanity", "config.json"),
  ];
  for (const p of candidates) {
    try {
      const cfg = JSON.parse(readFileSync(p, "utf8"));
      const t = cfg.authToken || cfg.token || "";
      if (t) return t;
    } catch {}
  }
  return "";
}

const localEnv = loadEnvLocal();
const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || localEnv.NEXT_PUBLIC_SANITY_PROJECT_ID || "nmxgbb8x";
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || localEnv.NEXT_PUBLIC_SANITY_DATASET || "production";
const TOKEN = process.env.SANITY_API_TOKEN || localEnv.SANITY_API_TOKEN || loadCliToken();

if (!TOKEN) {
  console.error(
    "\n❌  SANITY_API_TOKEN is not set.\n" +
    "    1. Go to https://www.sanity.io/manage/project/" + PROJECT_ID + "/api\n" +
    '    2. Create a "Editor" or "Admin" token\n' +
    "    3. Add it to .env.local as: SANITY_API_TOKEN=sk...\n" +
    "    OR pass it inline:  SANITY_API_TOKEN=sk... node scripts/import-data.mjs\n"
  );
  process.exit(1);
}

const client = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: "2024-01-01",
  token: TOKEN,
  useCdn: false,
});

// --- Helpers ---------------------------------------------------------------

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function playerId(player) {
  return `player-${slugify(player.name)}-${player.jerseyNumber}`;
}

function coachId(coach) {
  return `coach-${slugify(coach.name)}`;
}

/** Build a Sanity transaction from upsert specs.
 *  Uses createIfNotExists + patch.set so photo/headshot fields are untouched. */
function buildTransaction(upserts) {
  let tx = client.transaction();
  for (const { _id, _type, fields } of upserts) {
    tx = tx.createIfNotExists({ _id, _type });
    tx = tx.patch(_id, (p) => p.set(fields));
  }
  return tx;
}

// --- Load data -------------------------------------------------------------

const data = JSON.parse(readFileSync(join(root, "import-data.json"), "utf8"));
const players = data.players || [];
const coaches = data.coaches || [];
const games = data.games || [];

console.log(`\n📂  Loaded import-data.json`);
console.log(`    Players: ${players.length}, Coaches: ${coaches.length}, Games: ${games.length}`);
console.log(`    Project: ${PROJECT_ID} / ${DATASET}\n`);

// --- Players ---------------------------------------------------------------

async function importPlayers() {
  const upserts = players.map((p) => ({
    _id: playerId(p),
    _type: "player",
    fields: {
      name: p.name,
      jerseyNumber: p.jerseyNumber,
      position: p.positions ?? [],
      team: p.team,
      gradYear: p.gradYear,
      isActive: true,
    },
  }));

  if (!upserts.length) return { created: 0, updated: 0 };

  // Find which already exist
  const ids = upserts.map((u) => u._id);
  const existing = await client.fetch(`*[_id in $ids]._id`, { ids });
  const existingSet = new Set(existing);

  await buildTransaction(upserts).commit({ visibility: "async" });

  const created = upserts.filter((u) => !existingSet.has(u._id)).length;
  const updated = upserts.filter((u) => existingSet.has(u._id)).length;
  return { created, updated };
}

// --- Coaches ---------------------------------------------------------------

async function importCoaches() {
  const upserts = coaches.map((c) => ({
    _id: coachId(c),
    _type: "coach",
    fields: {
      name: c.name,
      title: c.title,
      bio: c.bio ?? "",
      order: c.order,
    },
  }));

  if (!upserts.length) return { created: 0, updated: 0 };

  const ids = upserts.map((u) => u._id);
  const existing = await client.fetch(`*[_id in $ids]._id`, { ids });
  const existingSet = new Set(existing);

  await buildTransaction(upserts).commit({ visibility: "async" });

  const created = upserts.filter((u) => !existingSet.has(u._id)).length;
  const updated = upserts.filter((u) => existingSet.has(u._id)).length;
  return { created, updated };
}

// --- Games -----------------------------------------------------------------

async function importGames() {
  const upserts = games.map((g) => ({
    _id: g._id,
    _type: "game",
    fields: {
      opponent: g.opponent,
      date: g.date,
      location: g.location ?? "",
      isHome: g.isHome,
      gameType: g.gameType,
      notes: g.notes ?? "",
      // result intentionally omitted — never overwrite scores
    },
  }));

  if (!upserts.length) return { created: 0, updated: 0 };

  const ids = upserts.map((u) => u._id);
  const existing = await client.fetch(`*[_id in $ids]._id`, { ids });
  const existingSet = new Set(existing);

  await buildTransaction(upserts).commit({ visibility: "async" });

  const created = upserts.filter((u) => !existingSet.has(u._id)).length;
  const updated = upserts.filter((u) => existingSet.has(u._id)).length;
  return { created, updated };
}

// --- Run -------------------------------------------------------------------

try {
  console.log("⏳  Importing players...");
  const p = await importPlayers();
  console.log(`    ✅  Players: ${p.created} created, ${p.updated} updated`);

  console.log("⏳  Importing coaches...");
  const c = await importCoaches();
  console.log(`    ✅  Coaches: ${c.created} created, ${c.updated} updated`);

  console.log("⏳  Importing games...");
  const g = await importGames();
  console.log(`    ✅  Games: ${g.created} created, ${g.updated} updated`);

  console.log("\n🎉  Import complete.\n");
} catch (err) {
  console.error("\n❌  Import failed:", err.message);
  process.exit(1);
}
