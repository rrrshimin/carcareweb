import type { LocalizedGuideRegistryEntry } from "../content/guides/types";
import type { HreflangAlternate } from "../lib/pageSeoHead";
import { SITE_URL } from "../lib/pageSeoHead";
import { EN_TO_DE_PRODUCT_PATH } from "../de-poc/deSiteChrome";
import { EN_TO_ES_PRODUCT_PATH } from "../es-poc/esSiteChrome";
import { EN_TO_FR_PRODUCT_PATH } from "../fr-poc/frSiteChrome";
import { IT_PRODUCT_PREVIEW_PATHS } from "./itProductPreviewMeta";

export const IT_HOME_PATH = "/it";
export const IT_BLOG_HUB_PATH = "/it/blog";

export const IT_PRODUCT_PATHS = IT_PRODUCT_PREVIEW_PATHS;

/** EN path → localized IT marketing path (MANIFEST.csv). */
export const EN_TO_IT_PRODUCT_PATH: Record<string, (typeof IT_PRODUCT_PATHS)[number]> = {
  "/": IT_HOME_PATH,
  "/car-maintenance-tracker": "/it/app-manutenzione-auto",
  "/car-service-history": "/it/storico-manutenzione-auto",
  "/car-service-history-app": "/it/app-storico-manutenzione-auto",
  "/vehicle-maintenance-log": "/it/registro-manutenzione-auto",
  "/vehicle-service-reminder-app": "/it/promemoria-manutenzione-auto",
  "/share-car-maintenance-history": "/it/condividere-storico-manutenzione-auto",
  "/how-carcare-diary-works": "/it/come-funziona-carcare-diary",
  "/fleet-management-app": "/it/gestione-manutenzione-flotte",
  "/fleet-maintenance-app": "/it/app-manutenzione-flotte",
  "/small-business-fleet-management-app": "/it/gestione-flotta-piccole-imprese",
  "/car-rental-fleet-maintenance-app": "/it/manutenzione-flotte-autonoleggio",
  "/vehicle-maintenance-app-for-dealers": "/it/storico-manutenzione-auto-concessionari",
};

const IT_TO_EN_PRODUCT_PATH: Record<string, string> = Object.fromEntries(
  Object.entries(EN_TO_IT_PRODUCT_PATH).map(([en, it]) => [it, en]),
);

function stripTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function isItProductSitePath(pathname: string): boolean {
  return (IT_PRODUCT_PATHS as readonly string[]).includes(stripTrailingSlash(pathname));
}

export function isItBlogSitePath(pathname: string): boolean {
  const p = stripTrailingSlash(pathname);
  return p === IT_BLOG_HUB_PATH || p.startsWith(`${IT_BLOG_HUB_PATH}/`);
}

/**
 * Production Italian marketing chrome. Preview (`VITE_IT_POC`) also enables it.
 * `/it` is reserved for the Italian landing page, not a vehicle slug.
 */
export const IT_MARKETING_PUBLISHED = true;

/** True when Italian marketing routes exist in this bundle (preview flag only). */
export function isItMarketingChromeEnabled(): boolean {
  return Boolean(import.meta.env.VITE_IT_POC) || IT_MARKETING_PUBLISHED;
}

/** IT product marketing shell or IT blog (localized nav/footer). Preview-only. */
export function isItLocalizedMarketingPath(pathname: string): boolean {
  if (!isItMarketingChromeEnabled()) return false;
  return isItBlogSitePath(pathname) || isItProductSitePath(pathname);
}

/** Product hreflang: en + fr + de + es + it + x-default en. */
export function itPocProductHreflangAlternates(path: string): readonly HreflangAlternate[] | undefined {
  const normalized = stripTrailingSlash(path);
  const itFromEn = EN_TO_IT_PRODUCT_PATH[normalized];
  if (itFromEn) {
    return buildProductAlternates(normalized, itFromEn);
  }
  const en = IT_TO_EN_PRODUCT_PATH[normalized];
  if (en) {
    return buildProductAlternates(en, normalized);
  }
  return undefined;
}

function buildProductAlternates(enPath: string, itPath: string): HreflangAlternate[] {
  const alts: HreflangAlternate[] = [
    { hreflang: "en", path: enPath },
    { hreflang: "it", path: itPath },
    { hreflang: "x-default", path: enPath },
  ];
  const fr = EN_TO_FR_PRODUCT_PATH[enPath];
  const de = EN_TO_DE_PRODUCT_PATH[enPath];
  const es = EN_TO_ES_PRODUCT_PATH[enPath];
  let insertAt = 1;
  if (fr) alts.splice(insertAt++, 0, { hreflang: "fr", path: fr });
  if (de) alts.splice(insertAt++, 0, { hreflang: "de", path: de });
  if (es) alts.splice(insertAt++, 0, { hreflang: "es", path: es });
  return alts;
}

export const IT_SITE = {
  breadcrumbHome: "Home",
  breadcrumbGuides: "Guide",
  backToGuides: "Torna alle guide",
  readGuide: "Leggi la guida",
  header: {
    features: "Funzionalità",
    howItWorks: "Come funziona",
    faq: "Domande frequenti",
    forBusiness: "Per le aziende",
    guides: "Guide",
    downloadApp: "Scarica l'app",
    openMenu: "Apri il menu",
    closeMenu: "Chiudi il menu",
  },
  blogHub: {
    eyebrow: "Guide di CarCare Diary",
    title: "Guide alla manutenzione auto",
    lede:
      "Articoli pratici su tagliandi, storico manutenzione, checklist e come registrare gli interventi del veicolo.",
    ledeAppSuffix: ", un'app gratuita per iPhone e Android.",
    seoTitle: "Guide alla manutenzione auto | CarCare Diary",
    seoDescription:
      "Guide pratiche di manutenzione auto, storico dei tagliandi, checklist e registro del veicolo. Risorse gratuite di CarCare Diary.",
  },
  footer: {
    tagline:
      "L'app per registrare tagliandi, chilometraggio, promemoria e storico manutenzione condivisibile.",
    product: "Prodotto",
    guides: "Guide",
    help: "Assistenza",
    legal: "Informazioni legali",
    allRights: "Tutti i diritti riservati.",
  },
  store: {
    appStoreKicker: "Scarica su",
    appStoreName: "App Store",
    appStoreAria: "Scarica CarCare Diary dall'App Store",
    playKicker: "DISPONIBILE SU",
    playName: "Google Play",
    playAria: "Scarica CarCare Diary da Google Play",
  },
  mobileBanner: {
    title: "Scarica l'app CarCare Diary",
    dismiss: "Chiudi",
    freeOnAppStore: "Gratis sull'App Store",
    freeOnPlay: "Gratis su Google Play",
    get: "Scarica",
  },
} as const;

export const IT_FOOTER_PRODUCT_LINKS = [
  { to: "/it/app-manutenzione-auto", label: "App manutenzione auto" },
  { to: "/it/storico-manutenzione-auto", label: "Storico manutenzione auto" },
  { to: "/it/app-storico-manutenzione-auto", label: "App per lo storico manutenzione" },
  { to: "/it/promemoria-manutenzione-auto", label: "Promemoria manutenzione" },
  { to: "/it/condividere-storico-manutenzione-auto", label: "Condividi lo storico" },
  { to: "/it/registro-manutenzione-auto", label: "Registro manutenzione" },
  { to: "/it/gestione-manutenzione-flotte", label: "Gestione manutenzione flotte" },
  { to: "/it/app-manutenzione-flotte", label: "App manutenzione flotte" },
  { to: "/it/gestione-flotta-piccole-imprese", label: "Flotte per piccole imprese" },
  { to: "/it/manutenzione-flotte-autonoleggio", label: "Manutenzione auto a noleggio" },
  { to: "/it/storico-manutenzione-auto-concessionari", label: "Per concessionari e rivenditori" },
  { to: "/it/come-funziona-carcare-diary", label: "Come funziona" },
] as const;

/** Preview hub + translated batch-1 guides; untranslated titles stay English with a label. */
export const IT_FOOTER_GUIDE_LINKS = [
  { to: IT_BLOG_HUB_PATH, label: "Tutte le guide" },
  { to: "/it/blog/checklist-manutenzione-auto", label: "Checklist manutenzione auto" },
  { to: "/it/blog/come-registrare-manutenzione-auto", label: "Come registrare la manutenzione" },
  { to: "/it/blog/cosa-inserire-storico-manutenzione-auto", label: "Cosa inserire nello storico" },
  { to: "/it/blog/organizzare-storico-manutenzione-auto", label: "Organizzare i registri" },
] as const;

export const IT_HELP_LINKS = [
  { to: "/help", label: "Centro assistenza (in inglese)" },
  { to: "/help/getting-started-with-carcare-diary", label: "Primi passi (in inglese)" },
  { to: "/help/how-to-log-your-first-service", label: "Registra il primo intervento (in inglese)" },
  { to: "/help/how-to-share-your-vehicle-history", label: "Condividi lo storico (in inglese)" },
  { to: "/support", label: "Contatta l'assistenza (in inglese)" },
] as const;

export const IT_LEGAL_LINKS = [
  { to: "/privacy", label: "Informativa sulla privacy (in inglese)" },
  { to: "/terms", label: "Termini e condizioni (in inglese)" },
] as const;

export function buildItBlogHubJsonLd(
  entries: readonly LocalizedGuideRegistryEntry[],
): Record<string, unknown> {
  const guides = [...entries].sort((a, b) =>
    a.content.hero.title.localeCompare(b.content.hero.title, "it"),
  );
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: IT_SITE.blogHub.title,
    description: IT_SITE.blogHub.seoDescription,
    url: `${SITE_URL}${IT_BLOG_HUB_PATH}`,
    itemListElement: guides.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.content.hero.title,
      description: entry.content.seo.description,
      url: `${SITE_URL}${entry.path}`,
    })),
  };
}

export const IT_BLOG_HUB_SEO = {
  title: IT_SITE.blogHub.seoTitle,
  description: IT_SITE.blogHub.seoDescription,
  path: IT_BLOG_HUB_PATH,
  lang: "it" as const,
  ogLocale: "it_IT",
  ogType: "website" as const,
  alternates: [
    { hreflang: "en", path: "/blog" },
    { hreflang: "fr", path: "/fr/blog" },
    { hreflang: "de", path: "/de/blog" },
    { hreflang: "es", path: "/es/blog" },
    { hreflang: "it", path: IT_BLOG_HUB_PATH },
    { hreflang: "x-default", path: "/blog" },
  ],
};
