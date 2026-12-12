import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const envPath = path.join(root, ".env.local");
if (!fs.existsSync(envPath)) {
  throw new Error(".env.local nebyl nalezen.");
}

const envContent = fs.readFileSync(envPath, "utf8");
const env = {};
for (const line of envContent.split(/\r?\n/)) {
  const m = line.match(/^\s*([^#=]+?)\s*=\s*(.+?)\s*$/);
  if (m) {
    env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
  }
}

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (!supabaseUrl || !anonKey) {
  throw new Error("Chybí NEXT_PUBLIC_SUPABASE_URL nebo NEXT_PUBLIC_SUPABASE_ANON_KEY.");
}

async function fetchJson(endpoint) {
  const res = await fetch(`${supabaseUrl}/rest/v1/${endpoint}`, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
  });
  if (!res.ok) {
    throw new Error(`Supabase dotaz selhal (${res.status}): ${await res.text()}`);
  }
  return res.json();
}

async function checkImage(url) {
  if (!url || !/^https?:\/\//i.test(url)) return { ok: false, status: 0 };
  try {
    const res = await fetch(url, { method: "HEAD", redirect: "follow" });
    if (res.ok) return { ok: true, status: res.status };
    const getRes = await fetch(url, {
      method: "GET",
      headers: { Range: "bytes=0-63" },
      redirect: "follow",
    });
    return { ok: getRes.ok, status: getRes.status };
  } catch {
    return { ok: false, status: -1 };
  }
}

async function main() {
  const [reviewCards, publishedCards] = await Promise.all([
    fetchJson(
      "cards?status=eq.review&select=id,title,title_en,rarity,rarity_reason,rarity_reason_en,image_url,crop_x,crop_y,crop_w,crop_h,colophons(id,heurist_id,quote,translation_cs,translation_en,scribe,place,year,manuscript_shelfmark)&order=created_at.asc"
    ),
    fetchJson("cards?status=eq.published&select=id,colophons(heurist_id)"),
  ]);

  const publishedHeuristIds = new Set(
    publishedCards
      .map((c) => {
        const col = Array.isArray(c.colophons) ? c.colophons[0] : c.colophons;
        return col?.heurist_id != null ? String(col.heurist_id) : null;
      })
      .filter(Boolean)
  );

  const checks = await Promise.all(
    reviewCards.map(async (c) => {
      const col = Array.isArray(c.colophons) ? c.colophons[0] : c.colophons;
      const img = await checkImage(c.image_url);
      const hid = col?.heurist_id != null ? String(col.heurist_id) : "";
      const issues = [];
      if (!c.title?.trim()) issues.push("missing_title_cs");
      if (!c.title_en?.trim()) issues.push("missing_title_en");
      if (!col?.quote?.trim()) issues.push("missing_quote");
      if (!col?.translation_en?.trim()) issues.push("missing_translation_en");
      if (!c.rarity_reason?.trim()) issues.push("missing_rarity_reason_cs");
      if (!c.rarity_reason_en?.trim()) issues.push("missing_rarity_reason_en");
      if (hid && publishedHeuristIds.has(hid)) issues.push("duplicate_heurist_id");
      if (!img.ok) issues.push(`broken_image_http_${img.status}`);
      return { card: c, col, hid, img, issues };
    })
  );

  const ready = checks.filter((x) => x.issues.length === 0);
  const blocked = checks.filter((x) => x.issues.length > 0);

  const rarityCounts = {};
  for (const x of ready) {
    rarityCounts[x.card.rarity] = (rarityCounts[x.card.rarity] || 0) + 1;
  }

  const lines = [];
  lines.push("-- ============================================================================");
  lines.push("-- SCHVÁLENÍ KONTROLOVANÝCH KOLOFONŮ (status: 'review' -> 'published')");
  lines.push(`-- Vygenerováno: ${new Date().toISOString()}`);
  lines.push(`-- Celkem v 'review': ${checks.length} | Schváleno (100% v pořádku): ${ready.length} | Odloženo: ${blocked.length}`);
  lines.push(`-- Počty schválených podle rarit: ${JSON.stringify(rarityCounts)}`);
  lines.push("-- ============================================================================");
  lines.push("-- ODLOŽENÉ KARTY (NEBYLY SCHVÁLENY):");
  for (const b of blocked) {
    lines.push(
      `--   * #${b.hid || "?"} (${b.card.id}) [${b.card.rarity}] "${b.card.title}" -> důvod: ${b.issues.join(", ")} (URL: ${b.card.image_url})`
    );
  }
  lines.push("-- ============================================================================");
  lines.push("-- SCHVÁLENÉ KARTY:");
  for (const r of ready) {
    lines.push(`--   # ${r.hid || "?"} | ${r.card.id} | ${r.card.rarity.padEnd(9)} | ${r.card.title}`);
  }
  lines.push("");
  lines.push("BEGIN;");
  lines.push("");
  lines.push("UPDATE public.cards");
  lines.push("SET");
  lines.push("  status = 'published',");
  lines.push("  updated_at = NOW()");
  lines.push("WHERE status = 'review'");
  lines.push("  AND id IN (");
  ready.forEach((r, idx) => {
    const comma = idx < ready.length - 1 ? "," : "";
    lines.push(`    '${r.card.id}'${comma} -- #${r.hid || "?"} (${r.card.rarity}) ${r.card.title}`);
  });
  lines.push("  );");
  lines.push("");
  lines.push("COMMIT;");
  lines.push("");

  const outPath = path.join(root, "scripts", "approve_monika_review_cards.sql");
  fs.writeFileSync(outPath, lines.join("\n"), "utf8");
  console.log(`Generated ${outPath}: ${ready.length} ready, ${blocked.length} blocked.`);
  if (blocked.length > 0) {
    console.log("Blocked:", blocked.map((b) => `#${b.hid} ${b.card.id}: ${b.issues.join(",")}`).join("; "));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
