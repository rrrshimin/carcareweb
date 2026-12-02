/**
 * Validates dist/sitemap.xml: published FR URLs, no draft FR URLs,
 * and reciprocal xhtml:link hreflang (en, fr, de when published, x-default)
 * on EN+FR(+DE) article URLs and hubs.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EN_TO_FR_BLOG_PATH } from "./data/fr-en-blog-paths.mjs";
import { EN_TO_DE_BLOG_PATH } from "./data/en-de-blog-paths.mjs";
import { EN_TO_ES_BLOG_PATH } from "./data/en-es-blog-paths.mjs";
import { EN_TO_IT_BLOG_PATH } from "./data/en-it-blog-paths.mjs";

const SITE = "https://www.carcarediary.com";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const sitemapPath = path.join(root, "dist", "sitemap.xml");
const registryPath = path.join(root, "src/fr-poc/registry.ts");
const deRegistryPath = path.join(root, "src/de-poc/registry.ts");
const esRegistryPath = path.join(root, "src/es-poc/registry.ts");
const itRegistryPath = path.join(root, "src/it-poc/registry.ts");

const DE_ENTRY_RE =
  /\{\s*id:\s*"([^"]+)"[\s\S]*?path:\s*"(\/de\/blog\/[^"]+)"[\s\S]*?published:\s*(true|false)/g;

const ES_ENTRY_RE =
  /\{\s*id:\s*"([^"]+)"[\s\S]*?path:\s*"(\/es\/blog\/[^"]+)"[\s\S]*?published:\s*(true|false)/g;

const IT_ENTRY_RE =
  /\{\s*id:\s*"([^"]+)"[\s\S]*?path:\s*"(\/it\/blog\/[^"]+)"[\s\S]*?published:\s*(true|false)/g;

function publishedDeByEn() {
  if (!fs.existsSync(deRegistryPath)) return new Map();
  const source = fs.readFileSync(deRegistryPath, "utf8");
  const byEn = new Map();
  let m;
  while ((m = DE_ENTRY_RE.exec(source)) !== null) {
    if (m[3] !== "true") continue;
    const dePath = m[2];
    const enPath = Object.entries(EN_TO_DE_BLOG_PATH).find(([, de]) => de === dePath)?.[0];
    if (enPath) byEn.set(enPath, dePath);
  }
  return byEn;
}

function publishedEsByEn() {
  if (!fs.existsSync(esRegistryPath)) return new Map();
  const source = fs.readFileSync(esRegistryPath, "utf8");
  const byEn = new Map();
  let m;
  while ((m = ES_ENTRY_RE.exec(source)) !== null) {
    if (m[3] !== "true") continue;
    const esPath = m[2];
    const enPath = Object.entries(EN_TO_ES_BLOG_PATH).find(([, es]) => es === esPath)?.[0];
    if (enPath) byEn.set(enPath, esPath);
  }
  return byEn;
}

function publishedItByEn() {
  if (!fs.existsSync(itRegistryPath)) return new Map();
  const source = fs.readFileSync(itRegistryPath, "utf8");
  const byEn = new Map();
  let m;
  while ((m = IT_ENTRY_RE.exec(source)) !== null) {
    if (m[3] !== "true") continue;
    const itPath = m[2];
    const enPath = Object.entries(EN_TO_IT_BLOG_PATH).find(([, it]) => it === itPath)?.[0];
    if (enPath) byEn.set(enPath, itPath);
  }
  return byEn;
}

const FR_TO_EN = Object.fromEntries(
  Object.entries(EN_TO_FR_BLOG_PATH).map(([en, fr]) => [fr, en]),
);

const ENTRY_RE =
  /\{\s*id:\s*"([^"]+)"[\s\S]*?path:\s*"(\/fr\/blog\/[^"]+)"[\s\S]*?published:\s*(true|false)/g;

function loadFixtureMap() {
  const raw = process.env.FR_PROD_ROUTE_FIXTURE;
  if (!raw?.trim()) return null;
  try {
    return new Map(JSON.parse(raw).map((x) => [x.id, x.published === true]));
  } catch {
    console.error("FR_PROD_ROUTE_FIXTURE must be valid JSON array");
    process.exit(1);
  }
}

function publishedPairs() {
  const fixture = loadFixtureMap();
  const source = fs.readFileSync(registryPath, "utf8");
  const pairs = [];
  let m;
  while ((m = ENTRY_RE.exec(source)) !== null) {
    const id = m[1];
    const frPath = m[2];
    let pub = m[3] === "true";
    if (fixture?.has(id)) pub = fixture.get(id);
    if (!pub) continue;
    const enPath = FR_TO_EN[frPath];
    if (!enPath) {
      console.error(`validate-fr-sitemap: missing EN path for ${frPath}`);
      process.exit(1);
    }
    pairs.push({ enPath, frPath, enUrl: `${SITE}${enPath}`, frUrl: `${SITE}${frPath}` });
  }
  return pairs;
}

function parseUrlBlocks(xml) {
  const blocks = [];
  const re = /<url>\s*([\s\S]*?)\s*<\/url>/g;
  let m;
  while ((m = re.exec(xml)) !== null) blocks.push(m[1]);
  return blocks;
}

function locFromBlock(block) {
  const m = /<loc>([^<]+)<\/loc>/.exec(block);
  return m ? m[1] : null;
}

function hreflangMap(block) {
  const map = new Map();
  const re =
    /<xhtml:link[^>]+rel="alternate"[^>]+hreflang="([^"]+)"[^>]+href="([^"]+)"[^>]*\/?>/g;
  let m;
  while ((m = re.exec(block)) !== null) {
    map.set(m[1], m[2]);
  }
  return map;
}

function expectedAlternates(enUrl, frUrl, deUrl, esUrl, itUrl) {
  const map = new Map([
    ["en", enUrl],
    ["fr", frUrl],
  ]);
  if (deUrl) map.set("de", deUrl);
  if (esUrl) map.set("es", esUrl);
  if (itUrl) map.set("it", itUrl);
  map.set("x-default", enUrl);
  return map;
}

function alternatesMatch(block, enUrl, frUrl, deUrl, esUrl, itUrl) {
  const got = hreflangMap(block);
  const exp = expectedAlternates(enUrl, frUrl, deUrl, esUrl, itUrl);
  if (got.size !== exp.size) return false;
  for (const [k, v] of exp) {
    if (got.get(k) !== v) return false;
  }
  return true;
}

if (!fs.existsSync(sitemapPath)) {
  console.error("validate-fr-sitemap: dist/sitemap.xml missing — run npm run build");
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, "utf8");
if (publishedPairs().length > 0 && !xml.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"')) {
  console.error("validate-fr-sitemap: missing xmlns:xhtml on urlset (required when FR published)");
  process.exit(1);
}

const blocks = parseUrlBlocks(xml);
const blockByLoc = new Map();
for (const b of blocks) {
  const loc = locFromBlock(b);
  if (loc) blockByLoc.set(loc, b);
}

const pairs = publishedPairs();
const deByEn = publishedDeByEn();
const esByEn = publishedEsByEn();
const itByEn = publishedItByEn();
let failed = 0;
function pass(m) {
  console.log(`PASS: ${m}`);
}
function fail(m) {
  console.error(`FAIL: ${m}`);
  failed++;
}

const expectedFrLocs = new Set(
  pairs.length > 0
    ? [`${SITE}/fr/blog`, ...pairs.map((p) => p.frUrl)]
    : [],
);
const expectedDeLocs = new Set(
  deByEn.size > 0
    ? [`${SITE}/de/blog`, ...[...deByEn.values()].map((p) => `${SITE}${p}`)]
    : [],
);
const expectedEsLocs = new Set(
  esByEn.size > 0
    ? [`${SITE}/es/blog`, ...[...esByEn.values()].map((p) => `${SITE}${p}`)]
    : [],
);
const expectedItLocs = new Set(
  itByEn.size > 0
    ? [`${SITE}/it/blog`, ...[...itByEn.values()].map((p) => `${SITE}${p}`)]
    : [],
);

for (const { enUrl, frUrl, enPath } of pairs) {
  const dePath = deByEn.get(enPath);
  const esPath = esByEn.get(enPath);
  const itPath = itByEn.get(enPath);
  const deUrl = dePath ? `${SITE}${dePath}` : undefined;
  const esUrl = esPath ? `${SITE}${esPath}` : undefined;
  const itUrl = itPath ? `${SITE}${itPath}` : undefined;
  const enBlock = blockByLoc.get(enUrl);
  const frBlock = blockByLoc.get(frUrl);
  const deBlock = deUrl ? blockByLoc.get(deUrl) : undefined;
  const esBlock = esUrl ? blockByLoc.get(esUrl) : undefined;
  const itBlock = itUrl ? blockByLoc.get(itUrl) : undefined;
  if (!enBlock) fail(`missing <url> for EN ${enUrl}`);
  else pass(`has url block ${enUrl}`);
  if (!frBlock) fail(`missing <url> for FR ${frUrl}`);
  else pass(`has url block ${frUrl}`);
  if (deUrl && !deBlock) fail(`missing <url> for DE ${deUrl}`);
  else if (deUrl) pass(`has url block ${deUrl}`);
  if (esUrl && !esBlock) fail(`missing <url> for ES ${esUrl}`);
  else if (esUrl) pass(`has url block ${esUrl}`);
  if (itUrl && !itBlock) fail(`missing <url> for IT ${itUrl}`);
  else if (itUrl) pass(`has url block ${itUrl}`);
  if (enBlock && !alternatesMatch(enBlock, enUrl, frUrl, deUrl, esUrl, itUrl)) fail(`hreflang mismatch on EN ${enUrl}`);
  else if (enBlock) pass(`hreflang on EN ${enUrl}`);
  if (frBlock && !alternatesMatch(frBlock, enUrl, frUrl, deUrl, esUrl, itUrl)) fail(`hreflang mismatch on FR ${frUrl}`);
  else if (frBlock) pass(`hreflang on FR ${frUrl}`);
  if (deBlock && !alternatesMatch(deBlock, enUrl, frUrl, deUrl, esUrl, itUrl)) fail(`hreflang mismatch on DE ${deUrl}`);
  else if (deBlock) pass(`hreflang on DE ${deUrl}`);
  if (esBlock && !alternatesMatch(esBlock, enUrl, frUrl, deUrl, esUrl, itUrl)) fail(`hreflang mismatch on ES ${esUrl}`);
  else if (esBlock) pass(`hreflang on ES ${esUrl}`);
  if (itBlock && !alternatesMatch(itBlock, enUrl, frUrl, deUrl, esUrl, itUrl)) fail(`hreflang mismatch on IT ${itUrl}`);
  else if (itBlock) pass(`hreflang on IT ${itUrl}`);
}

if (pairs.length > 0) {
  const hubEn = `${SITE}/blog`;
  const hubFr = `${SITE}/fr/blog`;
  const hubDe = deByEn.size > 0 ? `${SITE}/de/blog` : undefined;
  const hubEs = esByEn.size > 0 ? `${SITE}/es/blog` : undefined;
  const hubIt = itByEn.size > 0 ? `${SITE}/it/blog` : undefined;
  const bEn = blockByLoc.get(hubEn);
  const bFr = blockByLoc.get(hubFr);
  const bDe = hubDe ? blockByLoc.get(hubDe) : undefined;
  const bEs = hubEs ? blockByLoc.get(hubEs) : undefined;
  const bIt = hubIt ? blockByLoc.get(hubIt) : undefined;
  function hubOk(block, loc) {
    if (!block) {
      fail(`missing hub ${loc}`);
      return;
    }
    if (!alternatesMatch(block, hubEn, hubFr, hubDe, hubEs, hubIt)) fail(`hub hreflang on ${loc}`);
    else pass(`hub hreflang on ${loc}`);
  }
  hubOk(bEn, hubEn);
  hubOk(bFr, hubFr);
  if (hubDe) hubOk(bDe, hubDe);
  if (hubEs) hubOk(bEs, hubEs);
  if (hubIt) hubOk(bIt, hubIt);
}

for (const loc of [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1])) {
  if (loc.includes("/fr/blog") && !expectedFrLocs.has(loc)) {
    fail(`unexpected FR URL in sitemap: ${loc}`);
  }
  if (loc.includes("/de/blog") && !expectedDeLocs.has(loc)) {
    fail(`unexpected DE URL in sitemap: ${loc}`);
  }
  if (loc.includes("/es/blog") && !expectedEsLocs.has(loc)) {
    fail(`unexpected ES URL in sitemap: ${loc}`);
  }
  if (loc.includes("/it/blog") && !expectedItLocs.has(loc)) {
    fail(`unexpected IT URL in sitemap: ${loc}`);
  }
}

if (failed) process.exit(1);
console.log("\nvalidate-fr-sitemap: all checks passed.");
