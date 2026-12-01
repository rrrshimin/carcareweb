/**
 * SSR entry for production DE static HTML (13 product pages + published guides + hub).
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppContent } from "../App";
import { buildBreadcrumbHeadScript, buildPageHeadHtml } from "../lib/pageSeoHead";
import { mergeDeAlternatesForSsg } from "./dePublishing";
import { getPublishedRegistryEntries, getRegistryEntryByPath } from "./registry.prod";
import { DE_BLOG_HUB_PATH, DE_BLOG_HUB_SEO, buildDeBlogHubJsonLd } from "./deSiteChrome";
import {
  DE_PRODUCT_BREADCRUMB_TITLE,
  DE_PRODUCT_PREVIEW_ROUTED_PATHS,
  getDeProductPreviewSeo,
} from "./deProductPreviewMeta";
import { getDeProductPreviewJsonLd } from "./deProductPreviewJsonLd";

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
  const page = buildPageHeadHtml(mergeDeAlternatesForSsg(entry.content.seo));
  const breadcrumb = buildBreadcrumbHeadScript(entry.content.breadcrumbTitle, entry.path, {
    locale: "de",
  });
  return `${page}\n    ${breadcrumb}`;
}

export function renderDeBlogHubAppHtml(): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={DE_BLOG_HUB_PATH}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
  );
}

export function buildDeBlogHubHeadHtml(): string {
  const published = getPublishedRegistryEntries();
  return buildPageHeadHtml(
    mergeDeAlternatesForSsg({
      ...DE_BLOG_HUB_SEO,
      ogType: "website",
      jsonLd: buildDeBlogHubJsonLd(published),
    }),
  );
}

export function getPublishedSsgPaths(): string[] {
  return getPublishedRegistryEntries().map((entry) => entry.path);
}

export function renderDeProductAppHtml(path: string): string {
  if (!(DE_PRODUCT_PREVIEW_ROUTED_PATHS as readonly string[]).includes(path)) {
    throw new Error(`No DE product route for path: ${path}`);
  }
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
  );
}

export function buildDeProductHeadHtml(path: string): string {
  const base = getDeProductPreviewSeo(path);
  if (!base) {
    throw new Error(`No DE product SEO for path: ${path}`);
  }
  const jsonLd = getDeProductPreviewJsonLd(path);
  const page = buildPageHeadHtml(mergeDeAlternatesForSsg({ ...base, jsonLd }));
  const breadcrumbTitle =
    DE_PRODUCT_BREADCRUMB_TITLE[path as keyof typeof DE_PRODUCT_BREADCRUMB_TITLE] ?? base.title;
  const breadcrumb = buildBreadcrumbHeadScript(breadcrumbTitle, path, { locale: "de" });
  return `${page}\n    ${breadcrumb}`;
}

export function getDeProductSsgPaths(): readonly string[] {
  return DE_PRODUCT_PREVIEW_ROUTED_PATHS;
}