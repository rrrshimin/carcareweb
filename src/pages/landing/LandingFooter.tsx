import { Link, useLocation } from "react-router-dom";
import { Logo } from "./Logo";
import {
  FR_FOOTER_GUIDE_LINKS,
  FR_FOOTER_PRODUCT_LINKS,
  FR_SITE,
  isFrLocalizedMarketingPath,
} from "../../fr-poc/frSiteChrome";
import {
  DE_FOOTER_GUIDE_LINKS,
  DE_FOOTER_PRODUCT_LINKS,
  DE_HELP_LINKS,
  DE_LEGAL_LINKS,
  DE_SITE,
  isDeLocalizedMarketingPath,
} from "../../de-poc/deSiteChrome";
import {
  ES_FOOTER_GUIDE_LINKS,
  ES_FOOTER_PRODUCT_LINKS,
  ES_HELP_LINKS,
  ES_LEGAL_LINKS,
  ES_SITE,
  isEsLocalizedMarketingPath,
} from "../../es-poc/esSiteChrome";
import {
  IT_FOOTER_GUIDE_LINKS,
  IT_FOOTER_PRODUCT_LINKS,
  IT_HELP_LINKS,
  IT_LEGAL_LINKS,
  IT_SITE,
  isItLocalizedMarketingPath,
} from "../../it-poc/itSiteChrome";

const productLinks = [
  { to: "/car-maintenance-tracker", label: "Car Maintenance Tracker" },
  { to: "/car-service-history", label: "Car Service History" },
  { to: "/car-service-history-app", label: "Car Service History App" },
  { to: "/vehicle-service-reminder-app", label: "Service Reminder App" },
  { to: "/share-car-maintenance-history", label: "Share Maintenance History" },
  { to: "/vehicle-maintenance-log", label: "Vehicle Maintenance Log" },
  { to: "/fleet-management-app", label: "Fleet Management App" },
  { to: "/fleet-maintenance-app", label: "Fleet Maintenance App" },
  { to: "/small-business-fleet-management-app", label: "Small Business Fleet App" },
  { to: "/car-rental-fleet-maintenance-app", label: "Car Rental Fleet App" },
  { to: "/vehicle-maintenance-app-for-dealers", label: "Dealers & Resellers" },
  { to: "/how-carcare-diary-works", label: "How It Works" },
];

const guideLinksEn = [
  { to: "/blog", label: "All Guides" },
  { to: "/blog/car-maintenance-checklist", label: "Maintenance Checklist" },
  { to: "/blog/how-to-track-car-maintenance", label: "How To Track Maintenance" },
  { to: "/blog/what-to-include-in-a-car-service-history", label: "Service History Guide" },
  { to: "/blog/how-to-keep-car-service-records-organized", label: "Organize Service Records" },
];

const helpLinksEn = [
  { to: "/help", label: "Help Center" },
  { to: "/help/getting-started-with-carcare-diary", label: "Getting Started" },
  { to: "/help/how-to-log-your-first-service", label: "Log Your First Service" },
  { to: "/help/how-to-share-your-vehicle-history", label: "Share Your History" },
  { to: "/support", label: "Contact Support" },
];

const legalLinksEn = [
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms & Conditions" },
];

const helpLinksFr = [
  { to: "/help", label: "Centre d'aide" },
  { to: "/help/getting-started-with-carcare-diary", label: "Premiers pas" },
  { to: "/help/how-to-log-your-first-service", label: "Enregistrer une intervention" },
  { to: "/help/how-to-share-your-vehicle-history", label: "Partager l'historique" },
  { to: "/support", label: "Contacter le support" },
] as const;

const frLegalLinks = [
  { to: "/privacy", label: "Politique de confidentialité" },
  { to: "/terms", label: "Conditions d'utilisation" },
] as const;

export function LandingFooter() {
  const { pathname } = useLocation();
  const fr = isFrLocalizedMarketingPath(pathname);
  const de = isDeLocalizedMarketingPath(pathname);
  const es = isEsLocalizedMarketingPath(pathname);
  const it = isItLocalizedMarketingPath(pathname);
  const activeGuideLinks = it
    ? [...IT_FOOTER_GUIDE_LINKS]
    : es
    ? [...ES_FOOTER_GUIDE_LINKS]
    : de
      ? [...DE_FOOTER_GUIDE_LINKS]
      : fr
        ? [...FR_FOOTER_GUIDE_LINKS]
        : guideLinksEn;
  const activeProductLinks = it
    ? [...IT_FOOTER_PRODUCT_LINKS]
    : es
    ? [...ES_FOOTER_PRODUCT_LINKS]
    : de
      ? [...DE_FOOTER_PRODUCT_LINKS]
      : fr
        ? [...FR_FOOTER_PRODUCT_LINKS]
        : productLinks;
  const activeLegalLinks = it
    ? [...IT_LEGAL_LINKS]
    : es
    ? [...ES_LEGAL_LINKS]
    : de
      ? [...DE_LEGAL_LINKS]
      : fr
        ? [...frLegalLinks]
        : legalLinksEn;
  const activeHelpLinks = it
    ? [...IT_HELP_LINKS]
    : es
    ? [...ES_HELP_LINKS]
    : de
      ? [...DE_HELP_LINKS]
      : fr
        ? [...helpLinksFr]
        : helpLinksEn;
  const site = it ? IT_SITE.footer : es ? ES_SITE.footer : de ? DE_SITE.footer : fr ? FR_SITE.footer : null;
  return (
    <footer className="border-t border-panel px-6 sm:px-10 lg:px-16 xl:px-20">
      <div className="max-w-[1280px] mx-auto py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 mb-12">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-sm text-muted max-w-[280px]">
              {site?.tagline ??
                "Car maintenance tracker for service logs, mileage, reminders, and shareable vehicle records."}
            </p>
          </div>

          <div className="flex gap-12 sm:gap-16 flex-wrap">
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">
                {site?.product ?? "Product"}
              </h4>
              <nav className="flex flex-col gap-3">
                {activeProductLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-sm text-muted hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-4">
                {site?.guides ?? (fr ? FR_SITE.footer.guides : "Guides")}
              </h4>
              <nav className="flex flex-col gap-3">
                {activeGuideLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-sm text-muted hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-4">
                {site?.help ?? "Help"}
              </h4>
              <nav className="flex flex-col gap-3">
                {activeHelpLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-sm text-muted hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-4">
                {site?.legal ?? "Legal"}
              </h4>
              <nav className="flex flex-col gap-3">
                {activeLegalLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-sm text-muted hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-panel flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} CarCare Diary.{" "}
            {site?.allRights ?? "All rights reserved."}
          </p>
          <a
            href="mailto:hello@carcarediary.com"
            className="text-xs text-muted hover:text-white transition-colors"
          >
            hello@carcarediary.com
          </a>
        </div>
      </div>
    </footer>
  );
}
