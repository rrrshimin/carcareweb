/**
 * Validates dist/es/ static HTML after production build + build-es-prod-ssg.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ES_UNPUBLISHED_GUIDE_PATHS = [
  "/es/blog/mejores-apps-mantenimiento-coche",
  "/es/blog/best-car-maintenance-apps",
];

const ES_PRODUCT_SSG_PATHS = [
  "/es",
  "/es/app-mantenimiento-coche",
  "/es/historial-mantenimiento-coche",
  "/es/app-historial-mantenimiento-coche",
  "/es/registro-mantenimiento-vehiculo",
  "/es/recordatorios-mantenimiento-coche",
  "/es/compartir-historial-mantenimiento-coche",
  "/es/como-funciona-carcare-diary",
  "/es/gestion-mantenimiento-flotas",
  "/es/app-mantenimiento-flotas",
  "/es/mantenimiento-vehiculos-pequenas-empresas",
  "/es/mantenimiento-flotas-alquiler-coches",
  "/es/historial-mantenimiento-vehiculos-compraventa",
];

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const esRegistryPath = path.join(root, "src/es-poc/registry.ts");

const ES_ENTRY_RE =
  /\{\s*id:\s*"([^"]+)"[\s\S]*?path:\s*"(\/es\/blog\/[^"]+)"[\s\S]*?published:\s*(true|false)/g;

function loadPublishedEsGuidePaths() {
  const source = fs.readFileSync(esRegistryPath, "utf8");
  const paths = [];
  let m;
  while ((m = ES_ENTRY_RE.exec(source)) !== null) {
    if (m[3] === "true") paths.push(m[2]);
  }
  return paths;
}

function walkEsStaticIndexFiles() {
  const esRoot = path.join(distDir, "es");
  if (!fs.existsSync(esRoot)) return [];
  const out = [];
  function walk(current) {
    for (const name of fs.readdirSync(current, { withFileTypes: true })) {
      const p = path.join(current, name.name);
      if (name.isDirectory()) walk(p);
      else if (name.name === "index.html") out.push(p);
    }
  }
  walk(esRoot);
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

const files = walkEsStaticIndexFiles();
const pathsOnDisk = new Set(files.map(htmlPathToUrl));
const publishedGuides = loadPublishedEsGuidePaths();
const hubUrl = "/es/blog";
const expectedCount = ES_PRODUCT_SSG_PATHS.length + publishedGuides.length + (publishedGuides.length ? 1 : 0);

for (const p of ES_PRODUCT_SSG_PATHS) {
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

for (const p of ES_UNPUBLISHED_GUIDE_PATHS) {
  if (pathsOnDisk.has(p)) fail(`unpublished Best Apps must not have static HTML at ${p}`);
  else pass(`unpublished excluded ${p}`);
}

if (files.length !== expectedCount) {
  fail(`expected ${expectedCount} ES HTML files (13 products + ${publishedGuides.length} guides + hub), found ${files.length}`);
} else {
  pass(`file count ${files.length} (13 products + ${publishedGuides.length} guides + hub)`);
}

const previewNoindexMarker = 'data-seo="es-preview-noindex"';

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const url = htmlPathToUrl(file);
  if (!html.includes(`data-ssg="es-prod"`)) fail(`${url}: missing data-ssg=es-prod`);
  else pass(`${url}: data-ssg=es-prod`);

  if (!html.includes(`lang="es"`)) fail(`${url}: html lang not es`);
  else pass(`${url}: lang=es`);

  if (html.includes(previewNoindexMarker)) fail(`${url}: must not contain preview noindex marker`);
  else pass(`${url}: no preview noindex`);

  if (/<meta\s+name="robots"[^>]*noindex/i.test(html)) {
    fail(`${url}: must not use robots noindex (production ES is indexable)`);
  } else pass(`${url}: indexable (no noindex)`);

  if (!html.includes('hreflang="es"')) fail(`${url}: missing hreflang es`);
  else pass(`${url}: hreflang es present`);

  if (!html.includes('hreflang="en"') || !html.includes('hreflang="fr"') || !html.includes('hreflang="de"') || !html.includes('hreflang="it"')) {
    fail(`${url}: missing reciprocal en/fr/de/it hreflang`);
  } else pass(`${url}: reciprocal en/fr/de/it hreflang`);

  if (!html.includes(`rel="canonical"`) || !html.includes("https://www.carcarediary.com/es")) {
    fail(`${url}: missing ES canonical`);
  } else pass(`${url}: canonical present`);
}

if (failed) process.exit(1);
console.log("\nvalidate-es-prod-ssg: all checks passed.");
