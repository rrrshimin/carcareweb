import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppContent } from "../App";
import { buildBreadcrumbHeadScript, buildPageHeadHtml } from "../lib/pageSeoHead";
import {
  ES_PRODUCT_BREADCRUMB_TITLE,
  ES_PRODUCT_PREVIEW_ROUTED_PATHS,
  getEsProductPreviewSeo,
} from "./esProductPreviewMeta";
import { getEsProductPreviewJsonLd } from "./esProductPreviewJsonLd";
import { getEsPreviewRegistryEntries, getEsRegistryEntryByPath } from "./registry";
import { mergeEsAlternatesForSsg } from "./esPublishing";
import { buildEsBlogHubJsonLd, ES_BLOG_HUB_PATH, ES_BLOG_HUB_SEO } from "./esSiteChrome";

export function renderEsProductPreviewAppHtml(path: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
  );
}

export function buildEsProductPreviewHeadHtml(path: string): string {
  if (path === ES_BLOG_HUB_PATH) {
    const guides = getEsPreviewRegistryEntries();
    const page = buildPageHeadHtml({
      ...ES_BLOG_HUB_SEO,
      jsonLd: buildEsBlogHubJsonLd(guides),
    });
    return page;
  }

  const guide = getEsRegistryEntryByPath(path);
  if (guide) {
    const page = buildPageHeadHtml(mergeEsAlternatesForSsg(guide.content.seo));
    const breadcrumb = buildBreadcrumbHeadScript(guide.content.breadcrumbTitle, guide.path, {
      locale: "es",
    });
    return `${page}\n    ${breadcrumb}`;
  }

  const base = getEsProductPreviewSeo(path);
  if (!base) {
    throw new Error(`No ES product preview SEO for path: ${path}`);
  }
  const jsonLdFromPath = getEsProductPreviewJsonLd(path);

  const page = buildPageHeadHtml({
    ...base,
    jsonLd: jsonLdFromPath,
  });
  const breadcrumbTitle =
    ES_PRODUCT_BREADCRUMB_TITLE[path as keyof typeof ES_PRODUCT_BREADCRUMB_TITLE] ?? base.title;
  const breadcrumb = buildBreadcrumbHeadScript(breadcrumbTitle, path, { locale: "es" });
  return `${page}\n    ${breadcrumb}`;
}

export function getEsPreviewSsgPaths(): readonly string[] {
  return [
    ...ES_PRODUCT_PREVIEW_ROUTED_PATHS,
    ES_BLOG_HUB_PATH,
    ...getEsPreviewRegistryEntries().map((entry) => entry.path),
  ];
}

export function getEsProductPreviewSsgPaths(): readonly string[] {
  return ES_PRODUCT_PREVIEW_ROUTED_PATHS;
}

export {
  ES_PRODUCT_PREVIEW_ROUTED_PATHS,
  getEsProductPreviewSeo,
} from "./esProductPreviewMeta";
