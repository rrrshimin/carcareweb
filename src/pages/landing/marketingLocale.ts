import { isDeLocalizedMarketingPath, DE_HOME_PATH } from "../../de-poc/deSiteChrome";
import { isFrLocalizedMarketingPath, FR_HOME_PATH } from "../../fr-poc/frSiteChrome";
import { isEsLocalizedMarketingPath, ES_HOME_PATH } from "../../es-poc/esSiteChrome";

export type MarketingLocale = "en" | "fr" | "de" | "es";

export function getMarketingLocale(pathname: string): MarketingLocale {
  if (isEsLocalizedMarketingPath(pathname)) return "es";
  if (isDeLocalizedMarketingPath(pathname)) return "de";
  if (isFrLocalizedMarketingPath(pathname)) return "fr";
  return "en";
}

export function localizedMarketingHomePath(locale: MarketingLocale): string {
  if (locale === "es") return ES_HOME_PATH;
  if (locale === "de") return DE_HOME_PATH;
  if (locale === "fr") return FR_HOME_PATH;
  return "/";
}