/**
 * After `vite build`, merges published FR/DE/ES/IT URLs into dist/sitemap.xml and adds
 * reciprocal xhtml:link hreflang (en, fr, de, es, it, x-default) on matching marketing URLs.
 *
 * x-default → EN URL (matches usePageSeo / mergeFrAlternatesForSsg).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EN_TO_FR_BLOG_PATH } from "./data/fr-en-blog-paths.mjs";
import { EN_TO_FR_PRODUCT_PATH } from "./data/fr-en-product-paths.mjs";
import { EN_TO_DE_PRODUCT_PATH } from "./data/en-de-product-paths.mjs";
import { EN_TO_DE_BLOG_PATH } from "./data/en-de-blog-paths.mjs";
import { EN_TO_ES_PRODUCT_PATH } from "./data/en-es-product-paths.mjs";
import { EN_TO_ES_BLOG_PATH } from "./data/en-es-blog-paths.mjs";
import { EN_TO_IT_PRODUCT_PATH } from "./data/en-it-product-paths.mjs";
import { EN_TO_IT_BLOG_PATH } from "./data/en-it-blog-paths.mjs";

const SITE = "https://www.carcarediary.com";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const registryPath = path.join(root, "src/fr-poc/registry.ts");
const deRegistryPath = path.join(root, "src/de-poc/registry.ts");
const esRegistryPath = path.join(root, "src/es-poc/registry.ts");
const itRegistryPath = path.join(root, "src/it-poc/registry.ts");
const distSitemap = path.join(root, "dist", "sitemap.xml");
const publicSitemap = path.join(root, "public", "sitemap.xml");

const FR_TO_EN = Object.fromEntries(
  Object.entries(EN_TO_FR_BLOG_PATH).map(([en, fr]) => [fr, en]),
);

const ENTRY_RE =
  /\{\s*id:\s*"([^"]+)"[\s\S]*?path:\s*"(\/fr\/blog\/[^"]+)"[\s\S]*?published:\s*(true|false)/g;

const DE_ENTRY_RE =
  /\{\s*id:\s*"([^"]+)"[\s\S]*?path:\s*"(\/de\/blog\/[^"]+)"[\s\S]*?published:\s*(true|false)/g;

const ES_ENTRY_RE =
  /\{\s*id:\s*"([^"]+)"[\s\S]*?path:\s*"(\/es\/blog\/[^"]+)"[\s\S]*?published:\s*(true|false)/g;

const IT_ENTRY_RE =
  /\{\s*id:\s*"([^"]+)"[\s\S]*?path:\s*"(\/it\/blog\/[^"]+)"[\s\S]*?published:\s*(true|false)/g;

function loadFixtureMap() {
  const raw = process.env.FR_PROD_ROUTE_FIXTURE;
  if (!raw?.trim()) return null;
  return new Map(JSON.parse(raw).map((x) => [x.id, x.published === true]));
}

/** @returns {{ frPath: string, enPath: string }[]} */
function getPublishedEnFrPairs() {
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
      console.warn(`merge-fr-sitemap: no EN path for ${frPath} (id ${id}), skipping pair`);
      continue;
    }
    pairs.push({ frPath, enPath });
  }
  return pairs.sort((a, b) => a.frPath.localeCompare(b.frPath));
}

function getPublishedDeBlogByEn() {
  if (!fs.existsSync(deRegistryPath)) return new Map();
  const source = fs.readFileSync(deRegistryPath, "utf8");
  const byEn = new Map();
  let m;
  while ((m = DE_ENTRY_RE.exec(source)) !== null) {
    const dePath = m[2];
    const pub = m[3] === "true";
    if (!pub) continue;
    const enPath = Object.entries(EN_TO_DE_BLOG_PATH).find(([, de]) => de === dePath)?.[0];
    if (enPath) byEn.set(enPath, dePath);
  }
  return byEn;
}

function getPublishedEsBlogByEn() {
  if (!fs.existsSync(esRegistryPath)) return new Map();
  const source = fs.readFileSync(esRegistryPath, "utf8");
  const byEn = new Map();
  let m;
  while ((m = ES_ENTRY_RE.exec(source)) !== null) {
    const esPath = m[2];
    const pub = m[3] === "true";
    if (!pub) continue;
    const enPath = Object.entries(EN_TO_ES_BLOG_PATH).find(([, es]) => es === esPath)?.[0];
    if (enPath) byEn.set(enPath, esPath);
  }
  return byEn;
}

function getPublishedItBlogByEn() {
  if (!fs.existsSync(itRegistryPath)) return new Map();
  const source = fs.readFileSync(itRegistryPath, "utf8");
  const byEn = new Map();
  let m;
  while ((m = IT_ENTRY_RE.exec(source)) !== null) {
    const itPath = m[2];
    const pub = m[3] === "true";
    if (!pub) continue;
    const enPath = Object.entries(EN_TO_IT_BLOG_PATH).find(([, it]) => it === itPath)?.[0];
    if (enPath) byEn.set(enPath, itPath);
  }
  return byEn;
}

function alternatesForPair(enPath, frPath, dePath, esPath, itPath) {
  const enUrl = `${SITE}${enPath}`;
  const frUrl = `${SITE}${frPath}`;
  const lines = [
    `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `    <xhtml:link rel="alternate" hreflang="fr" href="${frUrl}" />`,
  ];
  if (dePath) {
    lines.push(`    <xhtml:link rel="alternate" hreflang="de" href="${SITE}${dePath}" />`);
  }
  if (esPath) {
    lines.push(`    <xhtml:link rel="alternate" hreflang="es" href="${SITE}${esPath}" />`);
  }
  if (itPath) {
    lines.push(`    <xhtml:link rel="alternate" hreflang="it" href="${SITE}${itPath}" />`);
  }
  lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />`);
  return lines.join("\n");
}

function alternatesForProductTriple(enPath, frPath, dePath, esPath, itPath) {
  const enUrl = `${SITE}${enPath}`;
  const lines = [
    `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `    <xhtml:link rel="alternate" hreflang="fr" href="${SITE}${frPath}" />`,
  ];
  if (dePath) lines.push(`    <xhtml:link rel="alternate" hreflang="de" href="${SITE}${dePath}" />`);
  if (esPath) lines.push(`    <xhtml:link rel="alternate" hreflang="es" href="${SITE}${esPath}" />`);
  if (itPath) lines.push(`    <xhtml:link rel="alternate" hreflang="it" href="${SITE}${itPath}" />`);
  lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />`);
  return lines.join("\n");
}

function alternatesForHub(includeDe, includeEs, includeIt) {
  const enUrl = `${SITE}/blog`;
  const frUrl = `${SITE}/fr/blog`;
  const lines = [
    `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `    <xhtml:link rel="alternate" hreflang="fr" href="${frUrl}" />`,
  ];
  if (includeDe) {
    lines.push(`    <xhtml:link rel="alternate" hreflang="de" href="${SITE}/de/blog" />`);
  }
  if (includeEs) {
    lines.push(`    <xhtml:link rel="alternate" hreflang="es" href="${SITE}/es/blog" />`);
  }
  if (includeIt) {
    lines.push(`    <xhtml:link rel="alternate" hreflang="it" href="${SITE}/it/blog" />`);
  }
  lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />`);
  return lines.join("\n");
}

function ensureUrlsetXhtmlNs(xml) {
  if (xml.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"')) return xml;
  return xml.replace(
    /<urlset\s+xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"\s*>/,
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  );
}

/**
 * Insert xhtml:link alternates immediately after <loc>...</loc> if not already present for this pair.
 */
function injectAlternatesAfterLoc(xml, fullLoc, alternateBlock) {
  const locTag = `<loc>${fullLoc}</loc>`;
  let idx = xml.indexOf(locTag);
  if (idx === -1) return { xml, changed: false };
  const urlEnd = xml.indexOf("</url>", idx);
  if (urlEnd === -1) return { xml, changed: false };
  const block = xml.slice(idx, urlEnd);
  const wantedHrefs = [...alternateBlock.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  if (wantedHrefs.length && wantedHrefs.every((h) => block.includes(h))) {
    return { xml, changed: false };
  }
  const withoutAlt = block.replace(/\n\s*<xhtml:link[^>]*\/?>\s*/g, "\n");
  const nextBlock = `${locTag}\n${alternateBlock}${withoutAlt.slice(locTag.length)}`;
  const next = `${xml.slice(0, idx)}${nextBlock}${xml.slice(urlEnd)}`;
  return { xml: next, changed: true };
}

function localizedUrlEntry(marketingPath, lastmod, alternateBlock) {
  const loc = `${SITE}${marketingPath}`;
  return `  <url>
    <loc>${loc}</loc>
${alternateBlock}
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
}

const frUrlEntry = localizedUrlEntry;

let xml = fs.readFileSync(publicSitemap, "utf8");
const deBlogByEn = getPublishedDeBlogByEn();
const esBlogByEn = getPublishedEsBlogByEn();
const itBlogByEn = getPublishedItBlogByEn();
const pairs = getPublishedEnFrPairs().map((p) => ({
  ...p,
  dePath: deBlogByEn.get(p.enPath),
  esPath: esBlogByEn.get(p.enPath),
  itPath: itBlogByEn.get(p.enPath),
}));
const productTriplets = Object.entries(EN_TO_FR_PRODUCT_PATH)
  .map(([enPath, frPath]) => ({
    enPath,
    frPath,
    dePath: EN_TO_DE_PRODUCT_PATH[enPath],
    esPath: EN_TO_ES_PRODUCT_PATH[enPath],
    itPath: EN_TO_IT_PRODUCT_PATH[enPath],
  }))
  .filter((t) => t.dePath)
  .sort((a, b) => a.frPath.localeCompare(b.frPath));
const lastmod = new Date().toISOString().slice(0, 10);

if (pairs.length === 0 && productTriplets.length === 0) {
  fs.mkdirSync(path.dirname(distSitemap), { recursive: true });
  fs.writeFileSync(distSitemap, xml, "utf8");
  console.log("merge-fr-sitemap: no published FR guides — dist/sitemap.xml = public copy");
  process.exit(0);
}

xml = ensureUrlsetXhtmlNs(xml);
const hubAlt = alternatesForHub(deBlogByEn.size > 0, esBlogByEn.size > 0, itBlogByEn.size > 0);

function allLocs(s) {
  return new Set([...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]));
}

let r = injectAlternatesAfterLoc(xml, `${SITE}/blog`, hubAlt);
xml = r.xml;

for (const { enPath, frPath, dePath, esPath, itPath } of pairs) {
  const pairAlt = alternatesForPair(enPath, frPath, dePath, esPath, itPath);
  r = injectAlternatesAfterLoc(xml, `${SITE}${enPath}`, pairAlt);
  xml = r.xml;
  r = injectAlternatesAfterLoc(xml, `${SITE}${frPath}`, pairAlt);
  xml = r.xml;
}

for (const { enPath, frPath, dePath, esPath, itPath } of productTriplets) {
  const pairAlt = alternatesForProductTriple(enPath, frPath, dePath, esPath, itPath);
  r = injectAlternatesAfterLoc(xml, `${SITE}${enPath}`, pairAlt);
  xml = r.xml;
}

let locs = allLocs(xml);

for (const { enPath, frPath, dePath, esPath, itPath } of pairs) {
  const pairAlt = alternatesForPair(enPath, frPath, dePath, esPath, itPath);
  const frFull = `${SITE}${frPath}`;
  if (!locs.has(frFull)) {
    xml = xml.replace("</urlset>", `${frUrlEntry(frPath, lastmod, pairAlt)}\n</urlset>`);
    locs = allLocs(xml);
  }
  if (dePath) {
    const deFull = `${SITE}${dePath}`;
    if (!locs.has(deFull)) {
      xml = xml.replace("</urlset>", `${localizedUrlEntry(dePath, lastmod, pairAlt)}\n</urlset>`);
      locs = allLocs(xml);
    }
    r = injectAlternatesAfterLoc(xml, deFull, pairAlt);
    xml = r.xml;
  }
  if (esPath) {
    const esFull = `${SITE}${esPath}`;
    if (!locs.has(esFull)) {
      xml = xml.replace("</urlset>", `${localizedUrlEntry(esPath, lastmod, pairAlt)}\n</urlset>`);
      locs = allLocs(xml);
    }
    r = injectAlternatesAfterLoc(xml, esFull, pairAlt);
    xml = r.xml;
  }
  if (itPath) {
    const itFull = `${SITE}${itPath}`;
    if (!locs.has(itFull)) {
      xml = xml.replace("</urlset>", `${localizedUrlEntry(itPath, lastmod, pairAlt)}\n</urlset>`);
      locs = allLocs(xml);
    }
    r = injectAlternatesAfterLoc(xml, itFull, pairAlt);
    xml = r.xml;
  }
}

const frHubFull = `${SITE}/fr/blog`;
const deHubFull = `${SITE}/de/blog`;
const esHubFull = `${SITE}/es/blog`;
const itHubFull = `${SITE}/it/blog`;
if (!locs.has(frHubFull)) {
  xml = xml.replace("</urlset>", `${frUrlEntry("/fr/blog", lastmod, hubAlt)}\n</urlset>`);
  locs = allLocs(xml);
}
if (deBlogByEn.size > 0 && !locs.has(deHubFull)) {
  xml = xml.replace("</urlset>", `${localizedUrlEntry("/de/blog", lastmod, hubAlt)}\n</urlset>`);
  locs = allLocs(xml);
}
if (esBlogByEn.size > 0 && !locs.has(esHubFull)) {
  xml = xml.replace("</urlset>", `${localizedUrlEntry("/es/blog", lastmod, hubAlt)}\n</urlset>`);
  locs = allLocs(xml);
}
if (itBlogByEn.size > 0 && !locs.has(itHubFull)) {
  xml = xml.replace("</urlset>", `${localizedUrlEntry("/it/blog", lastmod, hubAlt)}\n</urlset>`);
  locs = allLocs(xml);
}
if (pairs.length > 0) {
  r = injectAlternatesAfterLoc(xml, frHubFull, hubAlt);
  xml = r.xml;
}
if (deBlogByEn.size > 0) {
  r = injectAlternatesAfterLoc(xml, deHubFull, hubAlt);
  xml = r.xml;
}
if (esBlogByEn.size > 0) {
  r = injectAlternatesAfterLoc(xml, esHubFull, hubAlt);
  xml = r.xml;
}
if (itBlogByEn.size > 0) {
  r = injectAlternatesAfterLoc(xml, itHubFull, hubAlt);
  xml = r.xml;
}

for (const { enPath, frPath, dePath, esPath, itPath } of productTriplets) {
  const pairAlt = alternatesForProductTriple(enPath, frPath, dePath, esPath, itPath);
  const frFull = `${SITE}${frPath}`;
  if (!locs.has(frFull)) {
    xml = xml.replace("</urlset>", `${frUrlEntry(frPath, lastmod, pairAlt)}\n</urlset>`);
    locs = allLocs(xml);
  }
  const deFull = `${SITE}${dePath}`;
  if (!locs.has(deFull)) {
    xml = xml.replace("</urlset>", `${localizedUrlEntry(dePath, lastmod, pairAlt)}\n</urlset>`);
    locs = allLocs(xml);
  }
  if (esPath) {
    const esFull = `${SITE}${esPath}`;
    if (!locs.has(esFull)) {
      xml = xml.replace("</urlset>", `${localizedUrlEntry(esPath, lastmod, pairAlt)}\n</urlset>`);
      locs = allLocs(xml);
    }
  }
  if (itPath) {
    const itFull = `${SITE}${itPath}`;
    if (!locs.has(itFull)) {
      xml = xml.replace("</urlset>", `${localizedUrlEntry(itPath, lastmod, pairAlt)}\n</urlset>`);
      locs = allLocs(xml);
    }
  }
}

const frHomeFull = `${SITE}/fr`;
const deHomeFull = `${SITE}/de`;
const esHomeFull = `${SITE}/es`;
const itHomeFull = `${SITE}/it`;
const homeAlt = alternatesForProductTriple("/", "/fr", "/de", "/es", "/it");
if (!locs.has(frHomeFull)) {
  xml = xml.replace("</urlset>", `${frUrlEntry("/fr", lastmod, homeAlt)}\n</urlset>`);
  locs = allLocs(xml);
}
if (!locs.has(deHomeFull)) {
  xml = xml.replace("</urlset>", `${localizedUrlEntry("/de", lastmod, homeAlt)}\n</urlset>`);
  locs = allLocs(xml);
}
if (!locs.has(esHomeFull)) {
  xml = xml.replace("</urlset>", `${localizedUrlEntry("/es", lastmod, homeAlt)}\n</urlset>`);
  locs = allLocs(xml);
}
if (!locs.has(itHomeFull)) {
  xml = xml.replace("</urlset>", `${localizedUrlEntry("/it", lastmod, homeAlt)}\n</urlset>`);
  locs = allLocs(xml);
}
r = injectAlternatesAfterLoc(xml, frHomeFull, homeAlt);
xml = r.xml;
r = injectAlternatesAfterLoc(xml, deHomeFull, homeAlt);
xml = r.xml;
r = injectAlternatesAfterLoc(xml, esHomeFull, homeAlt);
xml = r.xml;
r = injectAlternatesAfterLoc(xml, itHomeFull, homeAlt);
xml = r.xml;
r = injectAlternatesAfterLoc(xml, `${SITE}/`, homeAlt);
xml = r.xml;

fs.mkdirSync(path.dirname(distSitemap), { recursive: true });
fs.writeFileSync(distSitemap, xml, "utf8");
console.log(
  `merge-fr-sitemap: ${pairs.length} blog + ${deBlogByEn.size} DE blog + ${esBlogByEn.size} ES blog + ${itBlogByEn.size} IT blog + ${productTriplets.length} product set(s) (en/fr/de/es/it) — wrote dist/sitemap.xml`,
);
