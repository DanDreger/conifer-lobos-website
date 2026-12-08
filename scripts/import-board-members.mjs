/**
 * Import board members into Sanity.
 * Uses createIfNotExists + patch/set — never createOrReplace — so photos are preserved.
 */

import { createClient } from "@sanity/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const root = join(dirname(__filename), "..");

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
const DATASET   = process.env.NEXT_PUBLIC_SANITY_DATASET    || localEnv.NEXT_PUBLIC_SANITY_DATASET    || "production";
const TOKEN     = process.env.SANITY_API_TOKEN              || localEnv.SANITY_API_TOKEN              || loadCliToken();

if (!TOKEN) {
  console.error("❌  No SANITY_API_TOKEN found. Add it to .env.local or pass it inline.");
  process.exit(1);
}

const client = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: "2024-01-01",
  token: TOKEN,
  useCdn: false,
});

const members = [
  { _id: "boardMember-reinstein", name: "Darren Reinstein", role: "Treasurer",     order: 2 },
  { _id: "boardMember-ellis",     name: "Kristen Ellis",   role: "Secretary",      order: 3 },
  { _id: "boardMember-christy",   name: "Savana Christy",  role: "Senior Rep",     order: 4 },
  { _id: "boardMember-antanies",  name: "Jesi Antanies",   role: "Junior Rep",     order: 5 },
  { _id: "boardMember-warne",     name: "Dean Warne",      role: "Sophomore Rep",  order: 6 },
  { _id: "boardMember-sellers",   name: "Abby Sellers",    role: "Freshman Rep",   order: 7 },
];

const ids = members.map((m) => m._id);
const existing = await client.fetch(`*[_id in $ids]._id`, { ids });
const existingSet = new Set(existing);

let tx = client.transaction();
for (const { _id, name, role, order } of members) {
  tx = tx.createIfNotExists({ _id, _type: "boardMember" });
  tx = tx.patch(_id, (p) =>
    p.set({ name, role, order, isCurrent: true })
  );
}
await tx.commit({ visibility: "async" });

const created = members.filter((m) => !existingSet.has(m._id)).length;
const updated = members.filter((m) =>  existingSet.has(m._id)).length;

console.log(`\n✅  Board members: ${created} created, ${updated} updated`);
console.log("    Records:");
for (const m of members) {
  const tag = existingSet.has(m._id) ? "updated" : "created";
  console.log(`    [${tag}] ${m._id} — ${m.name} (${m.role}, order ${m.order})`);
}
console.log();
