/**
 * Validates dist/it/ static HTML after production build + build-it-prod-ssg.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const IT_UNPUBLISHED_GUIDE_PATHS = [
  "/it/blog/migliori-app-manutenzione-auto",
  "/it/blog/best-car-maintenance-apps",
  "/it/blog/how-to-track-car-maintenance",
];

const IT_PRODUCT_SSG_PATHS = [
  "/it",
  "/it/app-manutenzione-auto",
  "/it/storico-manutenzione-auto",
  "/it/app-storico-manutenzione-auto",
  "/it/registro-manutenzione-auto",
  "/it/promemoria-manutenzione-auto",
  "/it/condividere-storico-manutenzione-auto",
  "/it/come-funziona-carcare-diary",
  "/it/gestione-manutenzione-flotte",
  "/it/app-manutenzione-flotte",
  "/it/gestione-flotta-piccole-imprese",
  "/it/manutenzione-flotte-autonoleggio",
  "/it/storico-manutenzione-auto-concessionari",
];

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const itRegistryPath = path.join(root, "src/it-poc/registry.ts");

const IT_ENTRY_RE =
  /\{\s*id:\s*"([^"]+)"[\s\S]*?path:\s*"(\/it\/blog\/[^"]+)"[\s\S]*?published:\s*(true|false)/g;

function loadPublishedItGuidePaths() {
  const source = fs.readFileSync(itRegistryPath, "utf8");
  const paths = [];
  let m;
  while ((m = IT_ENTRY_RE.exec(source)) !== null) {
    if (m[3] === "true") paths.push(m[2]);
  }
  return paths;
}

function walkItStaticIndexFiles() {
  const itRoot = path.join(distDir, "it");
  if (!fs.existsSync(itRoot)) return [];
  const out = [];
  function walk(current) {
    for (const name of fs.readdirSync(current, { withFileTypes: true })) {
      const p = path.join(current, name.name);
      if (name.isDirectory()) walk(p);
      else if (name.name === "index.html") out.push(p);
    }
  }
  walk(itRoot);
  return out;
}

function htmlPathToUrl(fullPath) {
  const rel = path.relative(distDir, fullPath).replace(/\\/g, "/");
  return "/" + rel.replace(/\/index\.html$/, "");
}

let failed = 0;
function pass(msg) {
  console.log(`PASS: ${msg}`);
}
function fail(msg) {
  console.error(`FAIL: ${msg}`);
  failed++;
}

const files = walkItStaticIndexFiles();
const pathsOnDisk = new Set(files.map(htmlPathToUrl));
const publishedGuides = loadPublishedItGuidePaths();
const hubUrl = "/it/blog";
const expectedCount = IT_PRODUCT_SSG_PATHS.length + publishedGuides.length + (publishedGuides.length ? 1 : 0);

for (const p of IT_PRODUCT_SSG_PATHS) {
  if (!pathsOnDisk.has(p)) fail(`missing product ${p}/index.html`);
  else pass(`product static ${p}`);
}

if (publishedGuides.length) {
  if (!pathsOnDisk.has(hubUrl)) fail(`missing hub ${hubUrl}/index.html`);
  else pass("hub index.html present");
}

for (const p of publishedGuides) {
  if (!pathsOnDisk.has(p)) fail(`missing ${p}/index.html`);
  else pass(`article static ${p}`);
}

for (const p of IT_UNPUBLISHED_GUIDE_PATHS) {
  if (pathsOnDisk.has(p)) fail(`unpublished Best Apps must not have static HTML at ${p}`);
  else pass(`unpublished excluded ${p}`);
}

if (files.length !== expectedCount) {
  fail(`expected ${expectedCount} IT HTML files (13 products + ${publishedGuides.length} guides + hub), found ${files.length}`);
} else {
  pass(`file count ${files.length} (13 products + ${publishedGuides.length} guides + hub)`);
}

const previewNoindexMarker = 'data-seo="it-preview-noindex"';

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const url = htmlPathToUrl(file);
  if (!html.includes(`data-ssg="it-prod"`)) fail(`${url}: missing data-ssg=it-prod`);
  else pass(`${url}: data-ssg=it-prod`);

  if (!html.includes(`lang="it"`)) fail(`${url}: html lang not it`);
  else pass(`${url}: lang=it`);

  if (html.includes(previewNoindexMarker)) fail(`${url}: must not contain preview noindex marker`);
  else pass(`${url}: no preview noindex`);

  if (/<meta\s+name="robots"[^>]*noindex/i.test(html)) {
    fail(`${url}: must not use robots noindex (production IT is indexable)`);
  } else pass(`${url}: indexable (no noindex)`);

  if (!html.includes('hreflang="it"')) fail(`${url}: missing hreflang it`);
  else pass(`${url}: hreflang it present`);

  if (
    !html.includes('hreflang="en"') ||
    !html.includes('hreflang="fr"') ||
    !html.includes('hreflang="de"') ||
    !html.includes('hreflang="es"')
  ) {
    fail(`${url}: missing reciprocal en/fr/de/es hreflang`);
  } else pass(`${url}: reciprocal en/fr/de/es hreflang`);

  if (!html.includes(`rel="canonical"`) || !html.includes("https://www.carcarediary.com/it")) {
    fail(`${url}: missing IT canonical`);
  } else pass(`${url}: canonical present`);

  if (url.startsWith("/it/blog/") && url !== hubUrl) {
    if (!html.includes('"datePublished":"2026-12-02"')) fail(`${url}: missing datePublished`);
    else pass(`${url}: datePublished present`);
    if (!html.includes('"dateModified":"2026-12-02"')) fail(`${url}: missing dateModified`);
    else pass(`${url}: dateModified present`);
  }
}

if (failed) process.exit(1);
console.log("\nvalidate-it-prod-ssg: all checks passed.");
