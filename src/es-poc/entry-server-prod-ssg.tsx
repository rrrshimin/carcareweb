/**
 * SSR entry for production ES static HTML (13 product pages + published guides + hub).
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppContent } from "../App";
import { buildBreadcrumbHeadScript, buildPageHeadHtml } from "../lib/pageSeoHead";
import { mergeEsAlternatesForSsg } from "./esPublishing";
import { getPublishedRegistryEntries, getRegistryEntryByPath } from "./registry.prod";
import { ES_BLOG_HUB_PATH, ES_BLOG_HUB_SEO, buildEsBlogHubJsonLd } from "./esSiteChrome";
import {
  ES_PRODUCT_BREADCRUMB_TITLE,
  ES_PRODUCT_PREVIEW_ROUTED_PATHS,
  getEsProductPreviewSeo,
} from "./esProductPreviewMeta";
import { getEsProductPreviewJsonLd } from "./esProductPreviewJsonLd";

export function pathToStaticRelativeDir(entryPath: string): string {
  return entryPath.replace(/^\//, "");
}

export function renderLocalizedGuideAppHtml(path: string): string {
  const entry = getRegistryEntryByPath(path);
  if (!entry) {
    throw new Error(`No published localized guide for path: ${path}`);
  }
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
  );
}

export function buildLocalizedGuideHeadHtml(path: string): string {
  const entry = getRegistryEntryByPath(path);
  if (!entry) {
    throw new Error(`No published localized guide for path: ${path}`);
  }
  const page = buildPageHeadHtml(mergeEsAlternatesForSsg(entry.content.seo));
  const breadcrumb = buildBreadcrumbHeadScript(entry.content.breadcrumbTitle, entry.path, {
    locale: "es",
  });
  return `${page}\n    ${breadcrumb}`;
}

export function renderEsBlogHubAppHtml(): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={ES_BLOG_HUB_PATH}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
  );
}

export function buildEsBlogHubHeadHtml(): string {
  const published = getPublishedRegistryEntries();
  return buildPageHeadHtml(
    mergeEsAlternatesForSsg({
      ...ES_BLOG_HUB_SEO,
      ogType: "website",
      jsonLd: buildEsBlogHubJsonLd(published),
    }),
  );
}

export function getPublishedSsgPaths(): string[] {
  return getPublishedRegistryEntries().map((entry) => entry.path);
}

export function renderEsProductAppHtml(path: string): string {
  if (!(ES_PRODUCT_PREVIEW_ROUTED_PATHS as readonly string[]).includes(path)) {
    throw new Error(`No ES product route for path: ${path}`);
  }
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
  );
}

export function buildEsProductHeadHtml(path: string): string {
  const base = getEsProductPreviewSeo(path);
  if (!base) {
    throw new Error(`No ES product SEO for path: ${path}`);
  }
  const jsonLd = getEsProductPreviewJsonLd(path);
  const page = buildPageHeadHtml(mergeEsAlternatesForSsg({ ...base, jsonLd }));
  const breadcrumbTitle =
    ES_PRODUCT_BREADCRUMB_TITLE[path as keyof typeof ES_PRODUCT_BREADCRUMB_TITLE] ?? base.title;
  const breadcrumb = buildBreadcrumbHeadScript(breadcrumbTitle, path, { locale: "es" });
  return `${page}\n    ${breadcrumb}`;
}

export function getEsProductSsgPaths(): readonly string[] {
  return ES_PRODUCT_PREVIEW_ROUTED_PATHS;
}
