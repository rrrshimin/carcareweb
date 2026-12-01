import type { PageSeoHeadOptions } from "../lib/pageSeoHead";
import { dePocProductHreflangAlternates } from "./deSiteChrome";
import {
  DE_GUIDE_TITLE_BY_PATH,
  mergeDeAlternatesForSsgProd,
  resolveDeGuideInternalHrefProd,
} from "./dePublishing.generated";

const dePoc = Boolean(import.meta.env.VITE_DE_POC);

/** DE preview build: en/fr/de alternates (includes noindex via page options). */
export function mergeDePreviewAlternates(seo: PageSeoHeadOptions): PageSeoHeadOptions {
  const fromPath = dePocProductHreflangAlternates(seo.path);
  if (!fromPath?.length) return seo;
  return { ...seo, alternates: fromPath };
}

/** Production SSG + client: reciprocal en/fr/de on published DE product and guide pages. */
export function mergeDeAlternatesForSsg(seo: PageSeoHeadOptions): PageSeoHeadOptions {
  if (dePoc) return mergeDePreviewAlternates(seo);
  return mergeDeAlternatesForSsgProd(seo);
}

/** Production client: resolve markdown and structured internal guide links on DE pages. */
export function resolveDeGuideInternalHref(href: string): string {
  if (dePoc) return href;
  return resolveDeGuideInternalHrefProd(href);
}

/** Published DE article H1 for related-link labels. */
export function deGuideTitleForHref(href: string): string | undefined {
  const path = resolveDeGuideInternalHref(href);
  return DE_GUIDE_TITLE_BY_PATH[path];
}