import type { HreflangAlternate } from "../lib/pageSeoHead";
import type { PageSeoHeadOptions } from "../lib/pageSeoHead";
import { EN_TO_DE_BLOG_PATH, EN_TO_FR_BLOG_PATH } from "../fr-poc/frPublishing.generated";
import { EN_TO_ES_BLOG_PATH } from "../es-poc/esPublishing";
import {
  EN_TO_IT_PRODUCT_PATH,
  IT_BLOG_HUB_PATH,
  itPocProductHreflangAlternates,
} from "./itSiteChrome";
import {
  mergeItAlternatesForSsgProd,
  resolveItGuideInternalHrefProd,
} from "./itPublishing.generated";

/** EN blog path → IT path for all 46 published guides. */
export const EN_TO_IT_BLOG_PATH: Readonly<Record<string, string>> = {
  "/blog/when-to-change-engine-oil": "/it/blog/quando-cambiare-olio-motore",
  "/blog/when-to-change-coolant": "/it/blog/quando-cambiare-liquido-refrigerante",
  "/blog/when-to-replace-brake-pads": "/it/blog/quando-cambiare-pastiglie-freni",
  "/blog/why-wont-my-car-start": "/it/blog/perche-la-macchina-non-parte",
  "/blog/car-maintenance-checklist": "/it/blog/checklist-manutenzione-auto",
  "/blog/car-maintenance-schedule-by-mileage": "/it/blog/manutenzione-auto-per-chilometraggio",
  "/blog/what-to-include-in-a-car-service-history":
    "/it/blog/cosa-inserire-storico-manutenzione-auto",
  "/blog/when-to-check-tire-pressure": "/it/blog/quando-controllare-pressione-pneumatici",
  "/blog/what-does-check-engine-light-mean": "/it/blog/spia-motore-accesa-cosa-significa",
  "/blog/when-to-change-brake-fluid": "/it/blog/quando-cambiare-liquido-freni",
  "/blog/what-car-fluids-should-i-check": "/it/blog/quali-liquidi-auto-controllare",
  "/blog/used-car-inspection-checklist": "/it/blog/checklist-acquisto-auto-usata",
  "/blog/when-to-change-oil-filter": "/it/blog/quando-cambiare-filtro-olio",
  "/blog/when-to-change-fuel-filter": "/it/blog/quando-cambiare-filtro-carburante",
  "/blog/when-to-change-power-steering-fluid": "/it/blog/quando-cambiare-liquido-servosterzo",
  "/blog/when-to-change-transmission-fluid": "/it/blog/quando-cambiare-olio-cambio",
  "/blog/when-to-get-wheel-alignment": "/it/blog/quando-fare-convergenza-auto",
  "/blog/when-to-replace-brake-rotors": "/it/blog/quando-cambiare-dischi-freno",
  "/blog/when-to-replace-cabin-air-filter": "/it/blog/quando-cambiare-filtro-abitacolo",
  "/blog/when-to-replace-car-battery": "/it/blog/quando-cambiare-batteria-auto",
  "/blog/when-to-replace-engine-air-filter": "/it/blog/quando-cambiare-filtro-aria-motore",
  "/blog/when-to-replace-headlights": "/it/blog/quando-cambiare-lampadine-fari-auto",
  "/blog/when-to-replace-serpentine-belt": "/it/blog/quando-cambiare-cinghia-servizi-auto",
  "/blog/when-to-replace-shocks-and-struts": "/it/blog/quando-cambiare-ammortizzatori-auto",
  "/blog/when-to-replace-spark-plugs": "/it/blog/quando-cambiare-candele-auto",
  "/blog/when-to-replace-timing-belt": "/it/blog/quando-cambiare-cinghia-distribuzione",
  "/blog/when-to-replace-tires": "/it/blog/quando-cambiare-pneumatici-auto",
  "/blog/when-to-replace-windshield-wipers": "/it/blog/quando-cambiare-spazzole-tergicristallo",
  "/blog/when-to-rotate-tires": "/it/blog/ogni-quanti-chilometri-invertire-pneumatici",
  "/blog/when-to-service-car-ac": "/it/blog/quando-controllare-aria-condizionata-auto",
  "/blog/why-are-my-brakes-squeaking": "/it/blog/perche-freni-auto-fischiano",
  "/blog/why-are-my-tires-wearing-unevenly": "/it/blog/usura-irregolare-pneumatici-cause",
  "/blog/why-does-my-car-battery-keep-dying": "/it/blog/batteria-auto-si-scarica-continuamente",
  "/blog/why-does-my-car-smell-like-burning": "/it/blog/odore-bruciato-auto-cause",
  "/blog/why-does-my-car-smell-like-gas": "/it/blog/odore-benzina-auto-cause",
  "/blog/how-to-track-car-maintenance": "/it/blog/come-registrare-manutenzione-auto",
  "/blog/how-to-keep-car-service-records-organized": "/it/blog/organizzare-storico-manutenzione-auto",
  "/blog/how-to-prepare-car-for-road-trip": "/it/blog/preparare-auto-viaggio-lungo",
  "/blog/why-is-my-car-leaking-coolant": "/it/blog/perdita-liquido-refrigerante-auto",
  "/blog/why-is-my-car-leaking-oil": "/it/blog/perche-auto-perde-olio",
  "/blog/why-is-my-car-overheating": "/it/blog/perche-motore-auto-si-surriscalda",
  "/blog/why-is-my-car-pulling-to-one-side": "/it/blog/auto-tira-da-un-lato-cause",
  "/blog/why-is-my-car-shaking": "/it/blog/perche-auto-vibra-cause",
  "/blog/why-is-my-fuel-economy-getting-worse": "/it/blog/auto-consuma-piu-carburante-cause",
  "/blog/why-is-my-steering-wheel-shaking": "/it/blog/perche-volante-auto-vibra",
  "/blog/why-is-there-white-smoke-from-exhaust": "/it/blog/fumo-bianco-scarico-auto",
};

const IT_TO_EN_BLOG_PATH: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(EN_TO_IT_BLOG_PATH).map(([en, it]) => [it, en]),
);

function stripTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function buildGuideAlternates(enPath: string, itPath: string): HreflangAlternate[] {
  const alts: HreflangAlternate[] = [
    { hreflang: "en", path: enPath },
    { hreflang: "it", path: itPath },
    { hreflang: "x-default", path: enPath },
  ];
  const fr = EN_TO_FR_BLOG_PATH[enPath];
  const de = EN_TO_DE_BLOG_PATH[enPath];
  const es = EN_TO_ES_BLOG_PATH[enPath];
  let insertAt = 1;
  if (fr) alts.splice(insertAt++, 0, { hreflang: "fr", path: fr });
  if (de) alts.splice(insertAt++, 0, { hreflang: "de", path: de });
  if (es) alts.splice(insertAt++, 0, { hreflang: "es", path: es });
  return alts;
}

export function itPocGuideHreflangAlternates(path: string): readonly HreflangAlternate[] | undefined {
  const normalized = stripTrailingSlash(path);
  if (normalized === IT_BLOG_HUB_PATH || normalized === "/blog") {
    return [
      { hreflang: "en", path: "/blog" },
      { hreflang: "fr", path: "/fr/blog" },
      { hreflang: "de", path: "/de/blog" },
      { hreflang: "es", path: "/es/blog" },
      { hreflang: "it", path: IT_BLOG_HUB_PATH },
      { hreflang: "x-default", path: "/blog" },
    ];
  }
  const itFromEn = EN_TO_IT_BLOG_PATH[normalized];
  if (itFromEn) return buildGuideAlternates(normalized, itFromEn);
  const en = IT_TO_EN_BLOG_PATH[normalized];
  if (en) return buildGuideAlternates(en, normalized);
  return undefined;
}

const itPoc = Boolean(import.meta.env.VITE_IT_POC);

/** IT preview: en/fr/de/es/it alternates. Pages stay noindex in SSG and after hydration. */
export function mergeItPreviewAlternates(seo: PageSeoHeadOptions): PageSeoHeadOptions {
  const fromProduct = itPocProductHreflangAlternates(seo.path);
  if (fromProduct?.length) return { ...seo, alternates: fromProduct, noindex: true };
  const fromGuide = itPocGuideHreflangAlternates(seo.path);
  if (fromGuide?.length) return { ...seo, alternates: fromGuide, noindex: true };
  return { ...seo, noindex: true };
}

/** Production SSG + client: reciprocal en/fr/de/es/it on published IT product and guide pages. */
export function mergeItAlternatesForSsg(seo: PageSeoHeadOptions): PageSeoHeadOptions {
  if (itPoc) return mergeItPreviewAlternates(seo);
  return mergeItAlternatesForSsgProd(seo);
}

/** Preview maps all EN→IT links; production resolves by published set. */
export function resolveItGuideInternalHref(href: string): string {
  if (itPoc) {
    if (href.startsWith("/it/")) return href;
    if (href.startsWith("/blog/")) return EN_TO_IT_BLOG_PATH[href] ?? href;
    return EN_TO_IT_PRODUCT_PATH[href] ?? href;
  }
  return resolveItGuideInternalHrefProd(href);
}
