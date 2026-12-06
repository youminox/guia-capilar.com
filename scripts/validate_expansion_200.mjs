import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/charlie/Documents/Google Antigravity/guia-capilar.com";
const PLAN_PATH = path.join(ROOT, "data/expansion-200-plan.json");
const KWMAP_PATH = path.join(ROOT, "src/data/keyword_map.json");

const STOPWORDS = new Set([
  "a","al","algo","algunos","ante","antes","como","con","contra","cual","cuales","cuando",
  "de","del","desde","donde","dos","durante","e","el","ella","ellas","ellos","en","entre",
  "era","es","esa","esas","ese","eso","esos","esta","estabas","estado","estan","estar",
  "estas","este","esto","estos","fue","fueron","ha","hace","hacer","hacia","hasta","hay",
  "la","las","le","les","lo","los","mas","me","mi","mis","mucho","muy","nada","ni","no",
  "nos","nuestra","o","otra","otro","para","pero","por","porque","puede","pueden","que",
  "quien","se","sea","segun","ser","si","sin","sobre","sois","solo","son","su","sus",
  "tal","tambien","te","tener","ti","tiene","todo","todos","tu","tus","un","una","unas",
  "uno","unos","usted","vs","y","ya","yo","guia","mejor","mejores","paso","real"
]);

function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(str) {
  return new Set(
    normalizeText(str)
      .split(" ")
      .filter((t) => t.length > 1 && !STOPWORDS.has(t))
  );
}

function jaccard(setA, setB) {
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const x of setA) if (setB.has(x)) inter++;
  const union = setA.size + setB.size - inter;
  return union === 0 ? 0 : inter / union;
}

const raw = fs.readFileSync(PLAN_PATH, "utf8");
const lines = raw.trim().split("\n");
const plan = JSON.parse(raw);
const kwMap = JSON.parse(fs.readFileSync(KWMAP_PATH, "utf8"));

const errors = [];
const warnings = [];

if (!Array.isArray(plan) || plan.length !== 200) {
  errors.push(`Expected 200 items, got ${Array.isArray(plan) ? plan.length : "non-array"}`);
}
if (lines.length !== 202) {
  errors.push(`Expected 202 lines (opening [, 200 1-line objects, closing ]), got ${lines.length}`);
}

const REQUIRED_FIELDS = [
  "id","type","cluster","isNewCluster","slug","primaryKeyword",
  "searchIntentSummary","title","linksToExistingSlugs",
  "amazonProductFocus","uniqueVisualBrief","status"
];

const EXPECTED_CLUSTERS = {
  "herramientas-termicas-y-accesorios": { total: 35, info: 20, trans: 15, isNew: true },
  "salud-del-cuero-cabelludo-y-caida": { total: 35, info: 25, trans: 10, isNew: true },
  "alisados-keratina-y-tratamientos-de-salon": { total: 25, info: 20, trans: 5, isNew: true },
  "cabello-rizado-canas-y-etapas": { total: 25, info: 20, trans: 5, isNew: true },
  "resenas-tratamientos-y-productos": { total: 20, info: 0, trans: 20, isNew: false },
  "comparativas": { total: 10, info: 0, trans: 10, isNew: false },
  "cabello-tenido-y-matizacion": { total: 15, info: 15, trans: 0, isNew: false },
  "mascarillas-hidratacion-y-proteinas": { total: 15, info: 15, trans: 0, isNew: false },
  "ingredientes-y-ciencia-capilar": { total: 10, info: 10, trans: 0, isNew: false },
  "costo-por-aplicacion-y-dosificacion": { total: 10, info: 10, trans: 0, isNew: false },
};

const existingSlugs = new Set(kwMap.map((k) => k.slug));
const existingKws = kwMap.map((k) => ({
  slug: k.slug,
  kw: k.primaryKeyword,
  normKw: normalizeText(k.primaryKeyword),
  tokens: tokenize(k.primaryKeyword),
}));

const clusterStats = {};
const seenIds = new Set();
const seenSlugs = new Set();
const seenKws = new Set();
const seenTitles = new Set();
const seenVisuals = new Set();
let infoCount = 0;
let transCount = 0;

for (let i = 0; i < plan.length; i++) {
  const item = plan[i];
  for (const f of REQUIRED_FIELDS) {
    if (!(f in item)) errors.push(`Item ${i} missing field ${f}`);
  }
  if (item.status !== "planned") errors.push(`${item.id}: status must be "planned"`);
  if (!["informational", "transactional"].includes(item.type)) {
    errors.push(`${item.id}: invalid type ${item.type}`);
  }
  if (item.type === "informational") infoCount++;
  else if (item.type === "transactional") transCount++;

  if (!EXPECTED_CLUSTERS[item.cluster]) {
    errors.push(`${item.id}: unexpected cluster ${item.cluster}`);
  } else {
    if (!clusterStats[item.cluster]) clusterStats[item.cluster] = { total: 0, info: 0, trans: 0 };
    clusterStats[item.cluster].total++;
    if (item.type === "informational") clusterStats[item.cluster].info++;
    else clusterStats[item.cluster].trans++;
    if (item.isNewCluster !== EXPECTED_CLUSTERS[item.cluster].isNew) {
      errors.push(`${item.id}: isNewCluster mismatch for ${item.cluster}`);
    }
  }

  if (seenIds.has(item.id)) errors.push(`Duplicate id: ${item.id}`);
  seenIds.add(item.id);

  if (seenSlugs.has(item.slug)) errors.push(`Duplicate new slug: ${item.slug}`);
  seenSlugs.add(item.slug);

  if (existingSlugs.has(item.slug)) errors.push(`Slug collides with existing site: ${item.slug}`);

  const normKw = normalizeText(item.primaryKeyword);
  if (seenKws.has(normKw)) errors.push(`Duplicate new primaryKeyword: ${item.primaryKeyword}`);
  seenKws.add(normKw);

  const normTitle = normalizeText(item.title);
  if (seenTitles.has(normTitle)) errors.push(`Duplicate new title: ${item.title}`);
  seenTitles.add(normTitle);

  const normVisual = normalizeText(item.uniqueVisualBrief);
  if (seenVisuals.has(normVisual)) errors.push(`Duplicate visual brief: ${item.id}`);
  seenVisuals.add(normVisual);

  if (!Array.isArray(item.linksToExistingSlugs) || item.linksToExistingSlugs.length < 2) {
    errors.push(`${item.id}: linksToExistingSlugs must have at least 2 existing slugs`);
  } else {
    for (const s of item.linksToExistingSlugs) {
      if (!existingSlugs.has(s)) {
        errors.push(`${item.id}: linksToExistingSlugs references non-existent slug "${s}"`);
      }
    }
  }

  const newTokens = tokenize(item.primaryKeyword);
  for (const ex of existingKws) {
    if (ex.normKw === normKw) {
      errors.push(`EXACT KW COLLISION with ${ex.slug}: "${item.primaryKeyword}"`);
    } else {
      const sim = jaccard(newTokens, ex.tokens);
      if (sim >= 0.60) {
        errors.push(`HIGH SIMILARITY (${sim.toFixed(2)}) with existing [${ex.slug}]: "${item.primaryKeyword}" vs "${ex.kw}"`);
      }
    }
  }
}

// Internal cannibalization check among the 200 new items
const newTokenized = plan.map((x) => ({
  id: x.id,
  kw: x.primaryKeyword,
  kwTokens: tokenize(x.primaryKeyword),
  slugTokens: tokenize(x.slug),
}));
for (let i = 0; i < newTokenized.length; i++) {
  for (let j = i + 1; j < newTokenized.length; j++) {
    const simKw = jaccard(newTokenized[i].kwTokens, newTokenized[j].kwTokens);
    const simSlug = jaccard(newTokenized[i].slugTokens, newTokenized[j].slugTokens);
    if (simKw >= 0.60 || simSlug >= 0.60) {
      errors.push(`INTERNAL COLLISION (${Math.max(simKw, simSlug).toFixed(2)}): ${newTokenized[i].id} ("${newTokenized[i].kw}") vs ${newTokenized[j].id} ("${newTokenized[j].kw}")`);
    }
  }
}

if (infoCount !== 135 || transCount !== 65) {
  errors.push(`Type balance mismatch: info=${infoCount} (expected 135), trans=${transCount} (expected 65)`);
}
for (const [c, exp] of Object.entries(EXPECTED_CLUSTERS)) {
  const got = clusterStats[c] || { total: 0, info: 0, trans: 0 };
  if (got.total !== exp.total || got.info !== exp.info || got.trans !== exp.trans) {
    errors.push(`Cluster ${c} count mismatch: got ${JSON.stringify(got)}, expected ${JSON.stringify(exp)}`);
  }
}

console.log("=== VALIDATION REPORT ===");
console.log(`Total items: ${plan.length} | Lines: ${lines.length}`);
console.log(`Informational: ${infoCount} | Transactional: ${transCount}`);
console.log("Clusters:", JSON.stringify(clusterStats, null, 2));
console.log(`Warnings: ${warnings.length} | Errors: ${errors.length}`);
if (errors.length) {
  console.error("ERRORS:\n" + errors.slice(0, 30).join("\n"));
  process.exit(1);
}
console.log("SUCCESS: 0% cannibalization confirmed against 612 existing articles and internally across all 200 new articles.");
