import type { LocalizedGuideRegistryEntry } from "../content/guides/types";
import type { HreflangAlternate } from "../lib/pageSeoHead";
import { SITE_URL } from "../lib/pageSeoHead";
import { EN_TO_DE_PRODUCT_PATH } from "../de-poc/deSiteChrome";
import { EN_TO_FR_PRODUCT_PATH } from "../fr-poc/frSiteChrome";
import { ES_PRODUCT_PREVIEW_PATHS } from "./esProductPreviewMeta";

export const ES_HOME_PATH = "/es";
export const ES_BLOG_HUB_PATH = "/es/blog";

export const ES_PRODUCT_PATHS = ES_PRODUCT_PREVIEW_PATHS;

/** EN path → localized ES marketing path (MANIFEST.csv). */
export const EN_TO_ES_PRODUCT_PATH: Record<string, (typeof ES_PRODUCT_PATHS)[number]> = {
  "/": ES_HOME_PATH,
  "/car-maintenance-tracker": "/es/app-mantenimiento-coche",
  "/car-service-history": "/es/historial-mantenimiento-coche",
  "/car-service-history-app": "/es/app-historial-mantenimiento-coche",
  "/vehicle-maintenance-log": "/es/registro-mantenimiento-vehiculo",
  "/vehicle-service-reminder-app": "/es/recordatorios-mantenimiento-coche",
  "/share-car-maintenance-history": "/es/compartir-historial-mantenimiento-coche",
  "/how-carcare-diary-works": "/es/como-funciona-carcare-diary",
  "/fleet-management-app": "/es/gestion-mantenimiento-flotas",
  "/fleet-maintenance-app": "/es/app-mantenimiento-flotas",
  "/small-business-fleet-management-app": "/es/mantenimiento-vehiculos-pequenas-empresas",
  "/car-rental-fleet-maintenance-app": "/es/mantenimiento-flotas-alquiler-coches",
  "/vehicle-maintenance-app-for-dealers": "/es/historial-mantenimiento-vehiculos-compraventa",
};

const ES_TO_EN_PRODUCT_PATH: Record<string, string> = Object.fromEntries(
  Object.entries(EN_TO_ES_PRODUCT_PATH).map(([en, es]) => [es, en]),
);

function stripTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function isEsProductSitePath(pathname: string): boolean {
  return (ES_PRODUCT_PATHS as readonly string[]).includes(stripTrailingSlash(pathname));
}

export function isEsBlogSitePath(pathname: string): boolean {
  const p = stripTrailingSlash(pathname);
  return p === ES_BLOG_HUB_PATH || p.startsWith(`${ES_BLOG_HUB_PATH}/`);
}

/**
 * Production Spanish marketing chrome. Preview (`VITE_ES_POC`) also enables it.
 */
export const ES_MARKETING_PUBLISHED = true;

/** True when Spanish marketing routes exist in this bundle (preview or published). */
export function isEsMarketingChromeEnabled(): boolean {
  return Boolean(import.meta.env.VITE_ES_POC) || ES_MARKETING_PUBLISHED;
}

/** ES product marketing shell or ES blog (localized nav/footer). */
export function isEsLocalizedMarketingPath(pathname: string): boolean {
  if (!isEsMarketingChromeEnabled()) return false;
  return isEsBlogSitePath(pathname) || isEsProductSitePath(pathname);
}

/** Preview hreflang: en + fr + de (when mapped) + es + x-default en. Preview pages are noindex. */
export function esPocProductHreflangAlternates(path: string): readonly HreflangAlternate[] | undefined {
  const normalized = stripTrailingSlash(path);
  const esFromEn = EN_TO_ES_PRODUCT_PATH[normalized];
  if (esFromEn) {
    const alts: HreflangAlternate[] = [
      { hreflang: "en", path: normalized },
      { hreflang: "es", path: esFromEn },
      { hreflang: "x-default", path: normalized },
    ];
    const fr = EN_TO_FR_PRODUCT_PATH[normalized];
    const de = EN_TO_DE_PRODUCT_PATH[normalized];
    if (fr) alts.splice(1, 0, { hreflang: "fr", path: fr });
    if (de) alts.splice(fr ? 2 : 1, 0, { hreflang: "de", path: de });
    return alts;
  }
  const en = ES_TO_EN_PRODUCT_PATH[normalized];
  if (en) {
    const alts: HreflangAlternate[] = [
      { hreflang: "en", path: en },
      { hreflang: "es", path: normalized },
      { hreflang: "x-default", path: en },
    ];
    const fr = EN_TO_FR_PRODUCT_PATH[en];
    const de = EN_TO_DE_PRODUCT_PATH[en];
    if (fr) alts.splice(1, 0, { hreflang: "fr", path: fr });
    if (de) alts.splice(fr ? 2 : 1, 0, { hreflang: "de", path: de });
    return alts;
  }
  return undefined;
}

export const ES_SITE = {
  breadcrumbHome: "Inicio",
  breadcrumbGuides: "Guías",
  backToGuides: "Volver a las guías",
  readGuide: "Leer la guía",
  header: {
    features: "Funciones",
    howItWorks: "Cómo funciona",
    faq: "Preguntas frecuentes",
    forBusiness: "Para empresas",
    guides: "Guías",
    downloadApp: "Descargar app",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  blogHub: {
    eyebrow: "Guías de CarCare Diary",
    title: "Guías de mantenimiento del coche",
    lede:
      "Artículos prácticos sobre revisiones, historial de mantenimiento, listas de comprobación y cómo registrar los trabajos del vehículo.",
    ledeAppSuffix: ", una app gratuita para iPhone y Android.",
    seoTitle: "Guías de mantenimiento del coche | CarCare Diary",
    seoDescription:
      "Guías prácticas de mantenimiento del coche, historial de revisiones, listas de comprobación y registro del vehículo. Recursos gratuitos de CarCare Diary.",
  },
  footer: {
    tagline:
      "App para registrar el mantenimiento, los kilómetros, los recordatorios y el historial compartible de tu vehículo.",
    product: "Producto",
    guides: "Guías",
    help: "Ayuda",
    legal: "Legal",
    allRights: "Todos los derechos reservados.",
  },
  store: {
    appStoreKicker: "Descárgala en el",
    appStoreName: "App Store",
    appStoreAria: "Descargar CarCare Diary en App Store",
    playKicker: "DISPONIBLE EN",
    playName: "Google Play",
    playAria: "Descargar CarCare Diary en Google Play",
  },
  mobileBanner: {
    title: "Descargar la app CarCare Diary",
    dismiss: "Cerrar aviso",
    freeOnAppStore: "Gratis en App Store",
    freeOnPlay: "Gratis en Google Play",
    get: "Descargar",
  },
} as const;

export const ES_FOOTER_PRODUCT_LINKS = [
  { to: "/es/app-mantenimiento-coche", label: "App de mantenimiento del coche" },
  { to: "/es/historial-mantenimiento-coche", label: "Historial de mantenimiento" },
  { to: "/es/app-historial-mantenimiento-coche", label: "App de historial de revisiones" },
  { to: "/es/recordatorios-mantenimiento-coche", label: "Recordatorios de mantenimiento" },
  { to: "/es/compartir-historial-mantenimiento-coche", label: "Compartir el historial" },
  { to: "/es/registro-mantenimiento-vehiculo", label: "Registro de mantenimiento" },
  { to: "/es/gestion-mantenimiento-flotas", label: "Gestión del mantenimiento de flotas" },
  { to: "/es/app-mantenimiento-flotas", label: "App de mantenimiento de flotas" },
  { to: "/es/mantenimiento-vehiculos-pequenas-empresas", label: "Vehículos de pequeñas empresas" },
  { to: "/es/mantenimiento-flotas-alquiler-coches", label: "Flotas de coches de alquiler" },
  { to: "/es/historial-mantenimiento-vehiculos-compraventa", label: "Concesionarios y compraventas" },
  { to: "/es/como-funciona-carcare-diary", label: "Cómo funciona" },
] as const;

export const ES_FOOTER_GUIDE_LINKS = [
  { to: ES_BLOG_HUB_PATH, label: "Todas las guías" },
  { to: "/es/blog/lista-mantenimiento-coche", label: "Lista de mantenimiento" },
  { to: "/es/blog/como-registrar-mantenimiento-coche", label: "Cómo registrar el mantenimiento" },
  { to: "/es/blog/que-incluir-historial-mantenimiento-coche", label: "Historial de revisiones" },
  { to: "/es/blog/organizar-historial-mantenimiento-coche", label: "Organizar el historial" },
] as const;

export function buildEsBlogHubJsonLd(
  entries: readonly LocalizedGuideRegistryEntry[],
): Record<string, unknown> {
  const guides = [...entries].sort((a, b) =>
    a.content.hero.title.localeCompare(b.content.hero.title, "es"),
  );
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: ES_SITE.blogHub.title,
    description: ES_SITE.blogHub.seoDescription,
    url: `${SITE_URL}${ES_BLOG_HUB_PATH}`,
    itemListElement: guides.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.content.hero.title,
      description: entry.content.seo.description,
      url: `${SITE_URL}${entry.path}`,
    })),
  };
}

export const ES_BLOG_HUB_SEO = {
  title: ES_SITE.blogHub.seoTitle,
  description: ES_SITE.blogHub.seoDescription,
  path: ES_BLOG_HUB_PATH,
  lang: "es" as const,
  ogLocale: "es_ES",
  ogType: "website" as const,
  alternates: [
    { hreflang: "en", path: "/blog" },
    { hreflang: "fr", path: "/fr/blog" },
    { hreflang: "de", path: "/de/blog" },
    { hreflang: "es", path: ES_BLOG_HUB_PATH },
    { hreflang: "x-default", path: "/blog" },
  ],
};

export const ES_HELP_LINKS = [
  { to: "/help", label: "Centro de ayuda (inglés)" },
  { to: "/help/getting-started-with-carcare-diary", label: "Primeros pasos" },
  { to: "/help/how-to-log-your-first-service", label: "Registrar el primer servicio" },
  { to: "/help/how-to-share-your-vehicle-history", label: "Compartir el historial" },
  { to: "/support", label: "Contactar con soporte" },
] as const;

export const ES_LEGAL_LINKS = [
  { to: "/privacy", label: "Política de privacidad" },
  { to: "/terms", label: "Condiciones de uso" },
] as const;
