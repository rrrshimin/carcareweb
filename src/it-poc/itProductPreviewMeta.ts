import type { PageSeoHeadOptions } from "../lib/pageSeoHead";
import { itPocProductHreflangAlternates } from "./itSiteChrome";

export const IT_PRODUCT_PREVIEW_PATHS = [
  "/it",
  "/it/app-manutenzione-auto",
  "/it/storico-manutenzione-auto",
  "/it/app-storico-manutenzione-auto",
  "/it/registro-manutenzione-auto",
  "/it/promemoria-manutenzione-auto",
  "/it/condividere-storico-manutenzione-auto",
  "/it/come-funziona-carcare-diary",
  "/it/gestione-manutenzione-flotte",
  "/it/app-manutenzione-flotte",
  "/it/gestione-flotta-piccole-imprese",
  "/it/manutenzione-flotte-autonoleggio",
  "/it/storico-manutenzione-auto-concessionari",
] as const;

export const IT_PRODUCT_PREVIEW_ROUTED_PATHS = IT_PRODUCT_PREVIEW_PATHS;

export const IT_PRODUCT_BREADCRUMB_TITLE: Record<(typeof IT_PRODUCT_PREVIEW_PATHS)[number], string> = {
  "/it": "CarCare Diary inizio (IT)",
  "/it/app-manutenzione-auto": "App manutenzione auto",
  "/it/storico-manutenzione-auto": "Storico manutenzione auto",
  "/it/app-storico-manutenzione-auto": "App per lo storico manutenzione",
  "/it/registro-manutenzione-auto": "Registro manutenzione",
  "/it/promemoria-manutenzione-auto": "Promemoria manutenzione",
  "/it/condividere-storico-manutenzione-auto": "Condividi lo storico",
  "/it/come-funziona-carcare-diary": "Come funziona CarCare Diary",
  "/it/gestione-manutenzione-flotte": "Gestione manutenzione flotte",
  "/it/app-manutenzione-flotte": "App manutenzione flotte",
  "/it/gestione-flotta-piccole-imprese": "Flotte per piccole imprese",
  "/it/manutenzione-flotte-autonoleggio": "Manutenzione auto a noleggio",
  "/it/storico-manutenzione-auto-concessionari": "Per concessionari e rivenditori",
};

export function getItProductPreviewSeo(path: string): PageSeoHeadOptions | undefined {
  const seo = IT_PRODUCT_PREVIEW_SEO[path as keyof typeof IT_PRODUCT_PREVIEW_SEO];
  if (!seo) return undefined;
  return {
    ...seo,
    lang: "it",
    ogLocale: "it_IT",
    alternates: itPocProductHreflangAlternates(path),
  };
}

const IT_PRODUCT_PREVIEW_SEO: Record<
  (typeof IT_PRODUCT_PREVIEW_PATHS)[number],
  Omit<PageSeoHeadOptions, "lang" | "ogLocale" | "alternates">
> = {
  "/it": {
    title: "CarCare Diary - App per la manutenzione auto e lo storico dei tagliandi",
    description:
      "Registra tagliandi e riparazioni, controlla il chilometraggio, ricevi promemoria e condividi lo storico della tua auto. Gratis per iPhone e Android.",
    path: "/it",
    ogType: "website",
  },
  "/it/app-manutenzione-auto": {
    title: "App manutenzione auto: tagliandi, chilometri e promemoria | CarCare Diary",
    description:
      "Tieni sotto controllo la manutenzione auto, registra i tagliandi, aggiorna i chilometri e ricevi promemoria. Storico ordinato e condivisibile.",
    path: "/it/app-manutenzione-auto",
  },
  "/it/storico-manutenzione-auto": {
    title: "Storico manutenzione auto digitale | CarCare Diary",
    description:
      "Conserva tagliandi, riparazioni e chilometraggio della tua auto in un unico storico digitale. Organizza gli interventi e condividi i registri con CarCare Diary.",
    path: "/it/storico-manutenzione-auto",
  },
  "/it/app-storico-manutenzione-auto": {
    title: "App per lo storico manutenzione auto | CarCare Diary",
    description:
      "Salva tagliandi e riparazioni con date, chilometri, ricambi e note. Tieni uno storico manutenzione auto ordinato e condivisibile.",
    path: "/it/app-storico-manutenzione-auto",
  },
  "/it/registro-manutenzione-auto": {
    title: "Registro manutenzione auto digitale: tagliandi e chilometri | CarCare Diary",
    description:
      "Tieni un registro della manutenzione della tua auto con interventi, chilometraggio, ricambi, note e promemoria. Tutto in un'unica app.",
    path: "/it/registro-manutenzione-auto",
  },
  "/it/promemoria-manutenzione-auto": {
    title: "App promemoria manutenzione auto per km e scadenze | CarCare Diary",
    description:
      "Ricevi promemoria per tagliandi e manutenzione in base a chilometri e tempo. Controlla interventi in scadenza e già scaduti.",
    path: "/it/promemoria-manutenzione-auto",
  },
  "/it/condividere-storico-manutenzione-auto": {
    title: "Condividere lo storico manutenzione auto con un link | CarCare Diary",
    description:
      "Condividi gli interventi di manutenzione della tua auto con acquirenti, familiari e officine mediante un link pubblico di sola lettura.",
    path: "/it/condividere-storico-manutenzione-auto",
  },
  "/it/come-funziona-carcare-diary": {
    title: "Come funziona CarCare Diary - App manutenzione auto",
    description:
      "Scopri come registrare tagliandi e riparazioni, aggiornare i chilometri, ricevere promemoria e condividere lo storico della tua auto con CarCare Diary.",
    path: "/it/come-funziona-carcare-diary",
  },
  "/it/gestione-manutenzione-flotte": {
    title: "App gestione manutenzione flotte aziendali | CarCare Diary",
    description:
      "Gestisci tagliandi, chilometri, promemoria e storico manutenzione dei mezzi aziendali con una semplice app per piccole flotte.",
    path: "/it/gestione-manutenzione-flotte",
  },
  "/it/app-manutenzione-flotte": {
    title: "App manutenzione flotte: tagliandi e promemoria | CarCare Diary",
    description:
      "Registra manutenzione, chilometraggio e scadenze di ogni veicolo della tua flotta. Una semplice app mobile per piccole aziende.",
    path: "/it/app-manutenzione-flotte",
  },
  "/it/gestione-flotta-piccole-imprese": {
    title: "Gestione manutenzione flotte per piccole imprese | CarCare Diary",
    description:
      "Organizza manutenzione, chilometri e promemoria di auto e furgoni aziendali. Una semplice app per registrare gli interventi di piccoli parchi veicoli.",
    path: "/it/gestione-flotta-piccole-imprese",
  },
  "/it/manutenzione-flotte-autonoleggio": {
    title: "App manutenzione flotte autonoleggio | CarCare Diary",
    description:
      "Registra tagliandi, chilometri, promemoria e storico della manutenzione delle auto a noleggio. App semplice per piccole flotte.",
    path: "/it/manutenzione-flotte-autonoleggio",
  },
  "/it/storico-manutenzione-auto-concessionari": {
    title: "App storico manutenzione auto per concessionari | CarCare Diary",
    description:
      "Registra tagliandi e chilometraggi per i veicoli in vendita e condividi lo storico manutenzione con gli acquirenti tramite un link.",
    path: "/it/storico-manutenzione-auto-concessionari",
  },
};
