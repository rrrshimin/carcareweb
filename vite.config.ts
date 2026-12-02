import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { companiesHouseDisclosure } from "./src/content/companiesHouseDisclosure";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const frPocBuild = process.env.FR_POC === "1";
const dePocBuild = process.env.DE_POC === "1";
const esPocBuild = process.env.ES_POC === "1";
const itPocBuild = process.env.IT_POC === "1";

function generateFrProdRegistryPlugin(): Plugin {
  return {
    name: "generate-fr-prod-registry",
    buildStart() {
      const r = spawnSync(process.execPath, [path.join(projectRoot, "scripts/generate-fr-registry-prod.mjs")], {
        cwd: projectRoot,
        stdio: "inherit",
        env: process.env,
      });
      if (r.status !== 0) {
        throw new Error("generate-fr-registry-prod.mjs failed");
      }
    },
    configureServer() {
      const r = spawnSync(process.execPath, [path.join(projectRoot, "scripts/generate-fr-registry-prod.mjs")], {
        cwd: projectRoot,
        stdio: "inherit",
        env: process.env,
      });
      if (r.status !== 0) {
        throw new Error("generate-fr-registry-prod.mjs failed");
      }
    },
  };
}

function outreachNoticeHtml(): Plugin {
  const block = `<template id="business-outreach-source"><section id="business-outreach"><h2>Sources</h2><p>${companiesHouseDisclosure}</p></section></template>`;
  return {
    name: "outreach-notice-html",
    transformIndexHtml(html) {
      return html.replace("</body>", `${block}</body>`);
    },
  };
}

export default defineConfig({
  plugins: [generateFrProdRegistryPlugin(), react(), tailwindcss(), outreachNoticeHtml()],
  define: {
    "import.meta.env.VITE_FR_POC": JSON.stringify(frPocBuild),
    "import.meta.env.VITE_DE_POC": JSON.stringify(dePocBuild),
    "import.meta.env.VITE_ES_POC": JSON.stringify(esPocBuild),
    "import.meta.env.VITE_IT_POC": JSON.stringify(itPocBuild),
  },
  resolve: {
    alias: {
      "@fr-poc-routes": path.resolve(
        projectRoot,
        dePocBuild || esPocBuild || itPocBuild
          ? "src/fr-poc/extraRoutes.de-build.stub.tsx"
          : frPocBuild
            ? "src/fr-poc/extraRoutes.tsx"
            : "src/fr-poc/extraRoutes.prod.pick.ts",
      ),
      "@de-poc-routes": path.resolve(
        projectRoot,
        esPocBuild || itPocBuild
          ? "src/de-poc/extraRoutes.stub.tsx"
          : dePocBuild
            ? "src/de-poc/extraRoutes.tsx"
            : "src/de-poc/extraRoutes.prod.pick.ts",
      ),
      "@es-poc-routes": path.resolve(
        projectRoot,
        frPocBuild || dePocBuild || itPocBuild
          ? "src/es-poc/extraRoutes.stub.tsx"
          : esPocBuild
            ? "src/es-poc/extraRoutes.tsx"
            : "src/es-poc/extraRoutes.prod.pick.ts",
      ),
      "@it-poc-routes": path.resolve(
        projectRoot,
        frPocBuild || dePocBuild || esPocBuild
          ? "src/it-poc/extraRoutes.stub.tsx"
          : itPocBuild
            ? "src/it-poc/extraRoutes.tsx"
            : "src/it-poc/extraRoutes.prod.pick.ts",
      ),
      "@fr-poc-hub-registry": path.resolve(
        projectRoot,
        frPocBuild ? "src/fr-poc/frBlogRegistry.preview.ts" : "src/fr-poc/frBlogRegistry.prod.ts",
      ),
      "@de-poc-hub-registry": path.resolve(
        projectRoot,
        dePocBuild ? "src/de-poc/deBlogRegistry.preview.ts" : "src/de-poc/deBlogRegistry.prod.ts",
      ),
      "@es-poc-hub-registry": path.resolve(
        projectRoot,
        esPocBuild ? "src/es-poc/esBlogRegistry.preview.ts" : "src/es-poc/esBlogRegistry.prod.ts",
      ),
      "@it-poc-hub-registry": path.resolve(
        projectRoot,
        itPocBuild ? "src/it-poc/itBlogRegistry.preview.ts" : "src/it-poc/itBlogRegistry.prod.ts",
      ),
    },
  },
  ssr: {
    noExternal: ["react-router", "react-router-dom"],
  },
});
