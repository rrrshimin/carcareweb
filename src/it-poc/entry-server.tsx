import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppContent } from "../App";
import { buildBreadcrumbHeadScript, buildPageHeadHtml } from "../lib/pageSeoHead";
import {
  IT_PRODUCT_BREADCRUMB_TITLE,
  IT_PRODUCT_PREVIEW_ROUTED_PATHS,
  getItProductPreviewSeo,
} from "./itProductPreviewMeta";
import { getItProductPreviewJsonLd } from "./itProductPreviewJsonLd";
import { getItPreviewRegistryEntries, getItRegistryEntryByPath } from "./registry";
import { mergeItAlternatesForSsg } from "./itPublishing";
import { buildItBlogHubJsonLd, IT_BLOG_HUB_PATH, IT_BLOG_HUB_SEO } from "./itSiteChrome";

export function renderItProductPreviewAppHtml(path: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
  );
}

export function buildItProductPreviewHeadHtml(path: string): string {
  if (path === IT_BLOG_HUB_PATH) {
    const guides = getItPreviewRegistryEntries();
    const page = buildPageHeadHtml(
      mergeItAlternatesForSsg({
        ...IT_BLOG_HUB_SEO,
        jsonLd: buildItBlogHubJsonLd(guides),
      }),
    );
    return page;
  }

  const guide = getItRegistryEntryByPath(path);
  if (guide) {
    const page = buildPageHeadHtml(mergeItAlternatesForSsg(guide.content.seo));
    const breadcrumb = buildBreadcrumbHeadScript(guide.content.breadcrumbTitle, guide.path, {
      locale: "it",
    });
    return `${page}\n    ${breadcrumb}`;
  }

  const base = getItProductPreviewSeo(path);
  if (!base) {
    throw new Error(`No IT product preview SEO for path: ${path}`);
  }
  const jsonLdFromPath = getItProductPreviewJsonLd(path);

  const page = buildPageHeadHtml({
    ...mergeItAlternatesForSsg(base),
    jsonLd: jsonLdFromPath,
  });
  const breadcrumbTitle =
    IT_PRODUCT_BREADCRUMB_TITLE[path as keyof typeof IT_PRODUCT_BREADCRUMB_TITLE] ?? base.title;
  const breadcrumb = buildBreadcrumbHeadScript(breadcrumbTitle, path, { locale: "it" });
  return `${page}\n    ${breadcrumb}`;
}

export function getItPreviewSsgPaths(): readonly string[] {
  return [
    ...IT_PRODUCT_PREVIEW_ROUTED_PATHS,
    IT_BLOG_HUB_PATH,
    ...getItPreviewRegistryEntries().map((entry) => entry.path),
  ];
}

export function getItProductPreviewSsgPaths(): readonly string[] {
  return getItPreviewSsgPaths();
}

export {
  IT_PRODUCT_PREVIEW_ROUTED_PATHS,
  getItProductPreviewSeo,
} from "./itProductPreviewMeta";
