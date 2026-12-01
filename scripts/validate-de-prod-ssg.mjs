/**
 * Validates dist/de/ static HTML after production build + build-de-prod-ssg.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DE_UNPUBLISHED_GUIDE_PATHS = [
  "/de/blog/beste-autowartung-apps",
  "/de/blog/best-car-maintenance-apps",
];

const DE_PRODUCT_SSG_PATHS = [
  "/de",
  "/de/autowartung-app",
  "/de/wartungshistorie-auto",
  "/de/digitales-serviceheft-app",
  "/de/wartungsprotokoll-auto",
  "/de/wartungserinnerung-auto",
  "/de/wartungshistorie-teilen",
  "/de/so-funktioniert-carcare-diary",
  "/de/fuhrparkmanagement-app",
  "/de/fuhrpark-wartung-app",
  "/de/fuhrparkverwaltung-kleine-unternehmen",
  "/de/mietwagen-wartung",
  "/de/wartungsdokumentation-autohandel",
];

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const deRegistryPath = path.join(root, "src/de-poc/registry.ts");

const DE_ENTRY_RE =
  /\{\s*id:\s*"([^"]+)"[\s\S]*?path:\s*"(\/de\/blog\/[^"]+)"[\s\S]*?published:\s*(true|false)/g;

function loadPublishedDeGuidePaths() {
  const source = fs.readFileSync(deRegistryPath, "utf8");
  const paths = [];
  let m;
  while ((m = DE_ENTRY_RE.exec(source)) !== null) {
    if (m[3] === "true") paths.push(m[2]);
  }
  return paths;
}

function walkDeStaticIndexFiles() {
  const deRoot = path.join(distDir, "de");
  if (!fs.existsSync(deRoot)) return [];
  const out = [];
  function walk(current) {
    for (const name of fs.readdirSync(current, { withFileTypes: true })) {
      const p = path.join(current, name.name);
      if (name.isDirectory()) walk(p);
      else if (name.name === "index.html") out.push(p);
    }
  }
  walk(deRoot);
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

const files = walkDeStaticIndexFiles();
const pathsOnDisk = new Set(files.map(htmlPathToUrl));
const publishedGuides = loadPublishedDeGuidePaths();
const hubUrl = "/de/blog";
const expectedCount = DE_PRODUCT_SSG_PATHS.length + publishedGuides.length + (publishedGuides.length ? 1 : 0);

for (const p of DE_PRODUCT_SSG_PATHS) {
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

for (const p of DE_UNPUBLISHED_GUIDE_PATHS) {
  if (pathsOnDisk.has(p)) fail(`unpublished Best Apps must not have static HTML at ${p}`);
  else pass(`unpublished excluded ${p}`);
}

if (files.length !== expectedCount) {
  fail(`expected ${expectedCount} DE HTML files (13 products + ${publishedGuides.length} guides + hub), found ${files.length}`);
} else {
  pass(`file count ${files.length} (13 products + ${publishedGuides.length} guides + hub)`);
}

const previewNoindexMarker = 'data-seo="de-preview-noindex"';

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const url = htmlPathToUrl(file);
  if (!html.includes(`data-ssg="de-prod"`)) fail(`${url}: missing data-ssg=de-prod`);
  else pass(`${url}: data-ssg=de-prod`);

  if (!html.includes(`lang="de"`)) fail(`${url}: html lang not de`);
  else pass(`${url}: lang=de`);

  if (html.includes(previewNoindexMarker)) fail(`${url}: must not contain preview noindex marker`);
  else pass(`${url}: no preview noindex`);

  if (/<meta\s+name="robots"[^>]*noindex/i.test(html)) {
    fail(`${url}: must not use robots noindex (production DE is indexable)`);
  } else pass(`${url}: indexable (no noindex)`);

  if (!html.includes('hreflang="de"')) fail(`${url}: missing hreflang de`);
  else pass(`${url}: hreflang de present`);
}

if (failed) process.exit(1);
console.log("\nvalidate-de-prod-ssg: all checks passed.");