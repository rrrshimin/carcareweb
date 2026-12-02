/**
 * Post-vite: prerender published IT product pages + guides + hub into dist/it/.
 * Only `dist/it/blog` is replaced; existing product HTML under dist/it/ is rewritten, not deleted as a tree.
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, "..");
const distDir = path.join(projectRoot, "dist");
const ssrOutDir = path.join(projectRoot, "dist-ssr-it-prod");

function stripDefaultSeo(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta name="description"[^>]*>\s*/gi, "")
    .replace(/<link rel="canonical"[^>]*>\s*/gi, "")
    .replace(/<meta property="og:[^"]+"[^>]*>\s*/gi, "")
    .replace(/<meta name="twitter:[^"]+"[^>]*>\s*/gi, "")
    .replace(/<meta name="robots"[^>]*>\s*/gi, "");
}

function buildProdItPageHtml(shellHtml, { appHtml, headSeo, lang }) {
  let html = stripDefaultSeo(shellHtml);
  html = html.replace("<html lang=\"en\">", `<html lang="${lang}" data-ssg="it-prod">`);
  html = html.replace(/<meta name="viewport"[^>]*>/, (match) => `${match}\n    ${headSeo}`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root" data-ssg="it-prod">${appHtml}</div>`,
  );
  return html;
}

execSync("node scripts/generate-fr-registry-prod.mjs", {
  cwd: projectRoot,
  stdio: "inherit",
  env: process.env,
});

const prodSsgEnv = { ...process.env, DE_POC: undefined, FR_POC: undefined, ES_POC: undefined, IT_POC: undefined };
delete prodSsgEnv.DE_POC;
delete prodSsgEnv.FR_POC;
delete prodSsgEnv.ES_POC;
delete prodSsgEnv.IT_POC;

execSync("npx vite build --ssr src/it-poc/entry-server-prod-ssg.tsx --outDir dist-ssr-it-prod", {
  cwd: projectRoot,
  stdio: "inherit",
  env: prodSsgEnv,
});

const {
  renderItProductAppHtml,
  buildItProductHeadHtml,
  getItProductSsgPaths,
  renderLocalizedGuideAppHtml,
  buildLocalizedGuideHeadHtml,
  renderItBlogHubAppHtml,
  buildItBlogHubHeadHtml,
  getPublishedSsgPaths,
  pathToStaticRelativeDir,
} = await import(pathToFileURL(path.join(ssrOutDir, "entry-server-prod-ssg.js")).href);

const shellPath = path.join(distDir, "index.html");
if (!fs.existsSync(shellPath)) {
  console.error("build-it-prod-ssg: dist/index.html missing — run vite build first");
  process.exit(1);
}

const itBlogRoot = path.join(distDir, "it", "blog");
if (fs.existsSync(itBlogRoot)) {
  fs.rmSync(itBlogRoot, { recursive: true });
}

const shellHtml = fs.readFileSync(shellPath, "utf8");
const productPaths = getItProductSsgPaths();
const articlePaths = getPublishedSsgPaths();
const written = [];

for (const productPath of productPaths) {
  const appHtml = renderItProductAppHtml(productPath);
  const headSeo = buildItProductHeadHtml(productPath);
  const html = buildProdItPageHtml(shellHtml, { appHtml, headSeo, lang: "it" });
  const outDir = path.join(distDir, ...pathToStaticRelativeDir(productPath).split("/"));
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "index.html");
  fs.writeFileSync(outFile, html, "utf8");
  written.push(outFile);
}

for (const articlePath of articlePaths) {
  const appHtml = renderLocalizedGuideAppHtml(articlePath);
  const headSeo = buildLocalizedGuideHeadHtml(articlePath);
  const html = buildProdItPageHtml(shellHtml, { appHtml, headSeo, lang: "it" });
  const outDir = path.join(distDir, ...pathToStaticRelativeDir(articlePath).split("/"));
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "index.html");
  fs.writeFileSync(outFile, html, "utf8");
  written.push(outFile);
}

if (articlePaths.length > 0) {
  const hubPath = "/it/blog";
  const hubAppHtml = renderItBlogHubAppHtml();
  const hubHeadSeo = buildItBlogHubHeadHtml();
  const hubHtml = buildProdItPageHtml(shellHtml, {
    appHtml: hubAppHtml,
    headSeo: hubHeadSeo,
    lang: "it",
  });
  const hubOutDir = path.join(distDir, ...pathToStaticRelativeDir(hubPath).split("/"));
  fs.mkdirSync(hubOutDir, { recursive: true });
  const hubOutFile = path.join(hubOutDir, "index.html");
  fs.writeFileSync(hubOutFile, hubHtml, "utf8");
  written.push(hubOutFile);
}

console.log(`it-prod-ssg: wrote ${written.length} static page(s) under ${distDir}:`);
for (const file of written) {
  console.log(`  ${file}`);
}
