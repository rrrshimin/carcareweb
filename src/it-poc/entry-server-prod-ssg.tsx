/**
 * SSR entry for production IT static HTML (13 product pages + published guides + hub).
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppContent } from "../App";
import { buildBreadcrumbHeadScript, buildPageHeadHtml } from "../lib/pageSeoHead";
import { mergeItAlternatesForSsg } from "./itPublishing";
import { getPublishedRegistryEntries, getRegistryEntryByPath } from "./registry.prod";
import { IT_BLOG_HUB_PATH, IT_BLOG_HUB_SEO, buildItBlogHubJsonLd } from "./itSiteChrome";
import {
  IT_PRODUCT_BREADCRUMB_TITLE,
  IT_PRODUCT_PREVIEW_ROUTED_PATHS,
  getItProductPreviewSeo,
} from "./itProductPreviewMeta";
import { getItProductPreviewJsonLd } from "./itProductPreviewJsonLd";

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
  const page = buildPageHeadHtml(mergeItAlternatesForSsg(entry.content.seo));
  const breadcrumb = buildBreadcrumbHeadScript(entry.content.breadcrumbTitle, entry.path, {
    locale: "it",
  });
  return `${page}\n    ${breadcrumb}`;
}

export function renderItBlogHubAppHtml(): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={IT_BLOG_HUB_PATH}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
  );
}

export function buildItBlogHubHeadHtml(): string {
  const published = getPublishedRegistryEntries();
  return buildPageHeadHtml(
    mergeItAlternatesForSsg({
      ...IT_BLOG_HUB_SEO,
      ogType: "website",
      jsonLd: buildItBlogHubJsonLd(published),
    }),
  );
}

export function getPublishedSsgPaths(): string[] {
  return getPublishedRegistryEntries().map((entry) => entry.path);
}

export function renderItProductAppHtml(path: string): string {
  if (!(IT_PRODUCT_PREVIEW_ROUTED_PATHS as readonly string[]).includes(path)) {
    throw new Error(`No IT product route for path: ${path}`);
  }
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
  );
}

export function buildItProductHeadHtml(path: string): string {
  const base = getItProductPreviewSeo(path);
  if (!base) {
    throw new Error(`No IT product SEO for path: ${path}`);
  }
  const jsonLd = getItProductPreviewJsonLd(path);
  const page = buildPageHeadHtml(mergeItAlternatesForSsg({ ...base, jsonLd }));
  const breadcrumbTitle =
    IT_PRODUCT_BREADCRUMB_TITLE[path as keyof typeof IT_PRODUCT_BREADCRUMB_TITLE] ?? base.title;
  const breadcrumb = buildBreadcrumbHeadScript(breadcrumbTitle, path, { locale: "it" });
  return `${page}\n    ${breadcrumb}`;
}

export function getItProductSsgPaths(): readonly string[] {
  return IT_PRODUCT_PREVIEW_ROUTED_PATHS;
}
