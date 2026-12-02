import type { PageSeoHeadOptions } from "../lib/pageSeoHead";
import { EN_TO_ES_PRODUCT_PATH, esPocProductHreflangAlternates } from "./esSiteChrome";
import {
  mergeEsAlternatesForSsgProd,
  resolveEsGuideInternalHrefProd,
} from "./esPublishing.generated";

/** EN blog path → ES preview path for batch-1 through batch-6 guides. */
export const EN_TO_ES_BLOG_PATH: Record<string, string> = {
  "/blog/car-maintenance-checklist": "/es/blog/lista-mantenimiento-coche",
  "/blog/car-maintenance-schedule-by-mileage": "/es/blog/mantenimiento-coche-por-kilometros",
  "/blog/what-to-include-in-a-car-service-history": "/es/blog/que-incluir-historial-mantenimiento-coche",
  "/blog/when-to-change-coolant": "/es/blog/cuando-cambiar-liquido-refrigerante",
  "/blog/when-to-change-engine-oil": "/es/blog/cuando-cambiar-aceite-motor",
  "/blog/when-to-replace-brake-pads": "/es/blog/cuando-cambiar-pastillas-freno",
  "/blog/why-wont-my-car-start": "/es/blog/por-que-mi-coche-no-arranca",
  "/blog/when-to-check-tire-pressure": "/es/blog/cuando-revisar-presion-neumaticos",
  "/blog/what-does-check-engine-light-mean": "/es/blog/testigo-motor-encendido-causas",
  "/blog/when-to-change-brake-fluid": "/es/blog/cuando-cambiar-liquido-frenos",
  "/blog/what-car-fluids-should-i-check": "/es/blog/que-liquidos-coche-revisar",
  "/blog/used-car-inspection-checklist": "/es/blog/checklist-comprar-coche-segunda-mano",
  "/blog/when-to-change-oil-filter": "/es/blog/cuando-cambiar-filtro-aceite",
  "/blog/when-to-change-fuel-filter": "/es/blog/cuando-cambiar-filtro-combustible",
  "/blog/when-to-change-power-steering-fluid": "/es/blog/cuando-cambiar-liquido-direccion-asistida",
  "/blog/when-to-change-transmission-fluid": "/es/blog/cuando-cambiar-aceite-transmision",
  "/blog/when-to-get-wheel-alignment": "/es/blog/cuando-hacer-alineacion-ruedas",
  "/blog/when-to-replace-brake-rotors": "/es/blog/cuando-cambiar-discos-freno",
  "/blog/when-to-replace-cabin-air-filter": "/es/blog/cuando-cambiar-filtro-habitaculo",
  "/blog/when-to-replace-car-battery": "/es/blog/cuando-cambiar-bateria-coche",
  "/blog/when-to-replace-engine-air-filter": "/es/blog/cuando-cambiar-filtro-aire-motor",
  "/blog/when-to-replace-headlights": "/es/blog/cuando-cambiar-bombillas-faros-coche",
  "/blog/when-to-replace-serpentine-belt": "/es/blog/cuando-cambiar-correa-accesorios-coche",
  "/blog/when-to-replace-shocks-and-struts": "/es/blog/cuando-cambiar-amortiguadores-coche",
  "/blog/when-to-replace-spark-plugs": "/es/blog/cuando-cambiar-bujias-coche",
  "/blog/when-to-replace-timing-belt": "/es/blog/cuando-cambiar-correa-distribucion-coche",
  "/blog/when-to-replace-tires": "/es/blog/cuando-cambiar-neumaticos-coche",
  "/blog/when-to-replace-windshield-wipers": "/es/blog/cuando-cambiar-escobillas-limpiaparabrisas",
  "/blog/when-to-rotate-tires": "/es/blog/cada-cuanto-rotar-neumaticos",
  "/blog/when-to-service-car-ac": "/es/blog/cuando-revisar-aire-acondicionado-coche",
  "/blog/why-are-my-brakes-squeaking": "/es/blog/por-que-chirrian-frenos-coche",
  "/blog/why-are-my-tires-wearing-unevenly": "/es/blog/desgaste-irregular-neumaticos-causas",
  "/blog/why-does-my-car-battery-keep-dying": "/es/blog/bateria-coche-se-descarga-constantemente",
  "/blog/why-does-my-car-smell-like-burning": "/es/blog/olor-quemado-coche-causas",
  "/blog/why-does-my-car-smell-like-gas": "/es/blog/olor-gasolina-coche-causas",
  "/blog/how-to-keep-car-service-records-organized": "/es/blog/organizar-historial-mantenimiento-coche",
  "/blog/how-to-prepare-car-for-road-trip": "/es/blog/preparar-coche-viaje-largo",
  "/blog/how-to-track-car-maintenance": "/es/blog/como-registrar-mantenimiento-coche",
  "/blog/why-is-my-car-leaking-coolant": "/es/blog/perdida-liquido-refrigerante-coche",
  "/blog/why-is-my-car-leaking-oil": "/es/blog/fuga-aceite-motor-coche",
  "/blog/why-is-my-car-overheating": "/es/blog/motor-coche-se-calienta-causas",
  "/blog/why-is-my-car-pulling-to-one-side": "/es/blog/coche-se-desvia-hacia-un-lado",
  "/blog/why-is-my-car-shaking": "/es/blog/coche-vibra-causas",
  "/blog/why-is-my-fuel-economy-getting-worse": "/es/blog/por-que-coche-consume-mas-combustible",
  "/blog/why-is-my-steering-wheel-shaking": "/es/blog/volante-vibra-causas",
  "/blog/why-is-there-white-smoke-from-exhaust": "/es/blog/humo-blanco-escape-coche",
};

const ES_GUIDE_TITLE_BY_PATH: Record<string, string> = {
  "/es/blog/lista-mantenimiento-coche": "Lista de mantenimiento del coche",
  "/es/blog/mantenimiento-coche-por-kilometros": "Tabla de mantenimiento del coche por kilometraje",
  "/es/blog/que-incluir-historial-mantenimiento-coche":
    "Qué debe incluir el historial de mantenimiento de un coche",
  "/es/blog/cuando-cambiar-liquido-refrigerante": "¿Cuándo cambiar el líquido refrigerante del coche?",
  "/es/blog/cuando-cambiar-aceite-motor": "¿Cuándo cambiar el aceite del motor?",
  "/es/blog/cuando-cambiar-pastillas-freno": "¿Cuándo cambiar las pastillas de freno?",
  "/es/blog/por-que-mi-coche-no-arranca": "¿Por qué mi coche no arranca?",
  "/es/blog/cuando-revisar-presion-neumaticos": "¿Cuándo comprobar la presión de los neumáticos?",
  "/es/blog/testigo-motor-encendido-causas": "¿Qué significa el testigo de avería del motor?",
  "/es/blog/cuando-cambiar-liquido-frenos": "¿Cuándo cambiar el líquido de frenos?",
  "/es/blog/que-liquidos-coche-revisar": "¿Qué líquidos del coche hay que revisar?",
  "/es/blog/checklist-comprar-coche-segunda-mano": "Lista para revisar un coche de segunda mano",
  "/es/blog/cuando-cambiar-filtro-aceite": "¿Cuándo cambiar el filtro de aceite?",
  "/es/blog/cuando-cambiar-filtro-combustible": "¿Cuándo cambiar el filtro de combustible?",
  "/es/blog/cuando-cambiar-liquido-direccion-asistida": "¿Cuándo cambiar el líquido de la dirección asistida?",
  "/es/blog/cuando-cambiar-aceite-transmision": "¿Cuándo cambiar el aceite de la transmisión?",
  "/es/blog/cuando-hacer-alineacion-ruedas": "¿Cuándo hacer una alineación de ruedas?",
  "/es/blog/cuando-cambiar-discos-freno": "¿Cuándo cambiar los discos de freno?",
  "/es/blog/cuando-cambiar-filtro-habitaculo": "¿Cuándo cambiar el filtro del habitáculo?",
  "/es/blog/cuando-cambiar-bateria-coche": "¿Cuándo cambiar la batería del coche?",
  "/es/blog/cuando-cambiar-filtro-aire-motor": "¿Cuándo cambiar el filtro de aire del motor?",
  "/es/blog/cuando-cambiar-bombillas-faros-coche": "¿Cuándo cambiar las bombillas de los faros?",
  "/es/blog/cuando-cambiar-correa-accesorios-coche": "¿Cuándo cambiar la correa de accesorios?",
  "/es/blog/cuando-cambiar-amortiguadores-coche": "¿Cuándo cambiar los amortiguadores?",
  "/es/blog/cuando-cambiar-bujias-coche": "¿Cuándo cambiar las bujías?",
  "/es/blog/cuando-cambiar-correa-distribucion-coche": "¿Cuándo cambiar la correa de distribución?",
  "/es/blog/cuando-cambiar-neumaticos-coche": "¿Cuándo cambiar los neumáticos?",
  "/es/blog/cuando-cambiar-escobillas-limpiaparabrisas": "¿Cuándo cambiar las escobillas del limpiaparabrisas?",
  "/es/blog/cada-cuanto-rotar-neumaticos": "¿Cuándo hay que rotar los neumáticos?",
  "/es/blog/cuando-revisar-aire-acondicionado-coche": "¿Cuándo revisar el aire acondicionado del coche?",
  "/es/blog/por-que-chirrian-frenos-coche": "¿Por qué chirrían los frenos?",
  "/es/blog/desgaste-irregular-neumaticos-causas": "¿Por qué se desgastan los neumáticos de forma irregular?",
  "/es/blog/bateria-coche-se-descarga-constantemente": "¿Por qué se descarga la batería del coche?",
  "/es/blog/olor-quemado-coche-causas": "¿Por qué huele a quemado el coche?",
  "/es/blog/olor-gasolina-coche-causas": "¿Por qué huele a gasolina el coche?",
  "/es/blog/organizar-historial-mantenimiento-coche": "Organizar el historial de mantenimiento",
  "/es/blog/preparar-coche-viaje-largo": "Preparar el coche para un viaje largo",
  "/es/blog/como-registrar-mantenimiento-coche": "Cómo registrar el mantenimiento del coche",
  "/es/blog/perdida-liquido-refrigerante-coche": "¿Por qué pierde refrigerante el coche?",
  "/es/blog/fuga-aceite-motor-coche": "¿Por qué pierde aceite el coche?",
  "/es/blog/motor-coche-se-calienta-causas": "¿Por qué se calienta el motor?",
  "/es/blog/coche-se-desvia-hacia-un-lado": "¿Por qué el coche se desvía hacia un lado?",
  "/es/blog/coche-vibra-causas": "¿Por qué vibra el coche?",
  "/es/blog/por-que-coche-consume-mas-combustible": "¿Por qué consume más combustible el coche?",
  "/es/blog/volante-vibra-causas": "¿Por qué vibra el volante?",
  "/es/blog/humo-blanco-escape-coche": "¿Por qué sale humo blanco del escape?",
};

const esPoc = Boolean(import.meta.env.VITE_ES_POC);

/** ES preview: en/fr/de/es alternates. Pages stay noindex in SSG and after hydration. */
export function mergeEsPreviewAlternates(seo: PageSeoHeadOptions): PageSeoHeadOptions {
  const fromPath = esPocProductHreflangAlternates(seo.path);
  if (fromPath?.length) return { ...seo, alternates: fromPath, noindex: true };
  return { ...seo, noindex: true };
}

/** Production SSG + client: reciprocal en/fr/de/es on published ES product and guide pages. */
export function mergeEsAlternatesForSsg(seo: PageSeoHeadOptions): PageSeoHeadOptions {
  if (esPoc) return mergeEsPreviewAlternates(seo);
  return mergeEsAlternatesForSsgProd(seo);
}

/** Preview maps all EN→ES links; production resolves by published set. */
export function resolveEsGuideInternalHref(href: string): string {
  if (esPoc) {
    if (href.startsWith("/es/")) return href;
    if (href.startsWith("/blog/")) return EN_TO_ES_BLOG_PATH[href] ?? href;
    return EN_TO_ES_PRODUCT_PATH[href] ?? href;
  }
  return resolveEsGuideInternalHrefProd(href);
}

export function esGuideTitleForHref(href: string): string | undefined {
  const path = resolveEsGuideInternalHref(href);
  return ES_GUIDE_TITLE_BY_PATH[path];
}
