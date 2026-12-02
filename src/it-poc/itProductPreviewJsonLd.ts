import { landingStrings } from "../pages/landing/landingStrings";
import { carMaintenanceTrackerCopyIt } from "../pages/product/carMaintenanceTracker/copyIt";
import { carServiceHistoryCopyIt } from "../pages/product/carServiceHistory/copyIt";
import { carServiceHistoryAppCopyIt } from "../pages/product/carServiceHistoryApp/copyIt";
import { vehicleMaintenanceLogCopyIt } from "../pages/product/vehicleMaintenanceLog/copyIt";
import { vehicleServiceReminderCopyIt } from "../pages/product/vehicleServiceReminder/copyIt";
import { shareCarMaintenanceHistoryCopyIt } from "../pages/product/shareCarMaintenanceHistory/copyIt";
import { howCarCareDiaryWorksCopyIt } from "../pages/product/howCarCareDiaryWorks/copyIt";
import { fleetManagementAppCopyIt } from "../pages/product/fleetManagementApp/copyIt";
import { fleetMaintenanceAppCopyIt } from "../pages/product/fleetMaintenanceApp/copyIt";
import { smallBusinessFleetManagementAppCopyIt } from "../pages/product/smallBusinessFleetManagementApp/copyIt";
import { carRentalFleetMaintenanceAppCopyIt } from "../pages/product/carRentalFleetMaintenanceApp/copyIt";
import { vehicleMaintenanceAppForDealersCopyIt } from "../pages/product/vehicleMaintenanceAppForDealers/copyIt";
import { getItProductPreviewSeo } from "./itProductPreviewMeta";

const OFFER_ZERO = { "@type": "Offer", price: "0", priceCurrency: "USD" };

function softwareApp(description: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "CarCare Diary",
    url: "https://www.carcarediary.com",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "iOS, Android",
    description,
    offers: OFFER_ZERO,
  };
}

function faqPage(items: readonly { question: string; answer: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

type ProductItCopy = {
  seo: { jsonLdSoftwareDescription: string };
  faqs: readonly { question: string; answer: string }[];
};

const PRODUCT_COPY_BY_PATH: Record<string, ProductItCopy> = {
  "/it/app-manutenzione-auto": {
    seo: carMaintenanceTrackerCopyIt.seo,
    faqs: carMaintenanceTrackerCopyIt.pageFaqs,
  },
  "/it/storico-manutenzione-auto": {
    seo: carServiceHistoryCopyIt.seo,
    faqs: carServiceHistoryCopyIt.pageFaqs,
  },
  "/it/app-storico-manutenzione-auto": {
    seo: carServiceHistoryAppCopyIt.seo,
    faqs: carServiceHistoryAppCopyIt.pageFaqs,
  },
  "/it/registro-manutenzione-auto": {
    seo: vehicleMaintenanceLogCopyIt.seo,
    faqs: vehicleMaintenanceLogCopyIt.faq.items,
  },
  "/it/promemoria-manutenzione-auto": {
    seo: vehicleServiceReminderCopyIt.seo,
    faqs: vehicleServiceReminderCopyIt.pageFaqs,
  },
  "/it/condividere-storico-manutenzione-auto": {
    seo: shareCarMaintenanceHistoryCopyIt.seo,
    faqs: shareCarMaintenanceHistoryCopyIt.pageFaqs,
  },
  "/it/come-funziona-carcare-diary": {
    seo: howCarCareDiaryWorksCopyIt.seo,
    faqs: howCarCareDiaryWorksCopyIt.pageFaqs,
  },
  "/it/gestione-manutenzione-flotte": {
    seo: fleetManagementAppCopyIt.seo,
    faqs: fleetManagementAppCopyIt.pageFaqs,
  },
  "/it/app-manutenzione-flotte": {
    seo: fleetMaintenanceAppCopyIt.seo,
    faqs: fleetMaintenanceAppCopyIt.pageFaqs,
  },
  "/it/gestione-flotta-piccole-imprese": {
    seo: smallBusinessFleetManagementAppCopyIt.seo,
    faqs: smallBusinessFleetManagementAppCopyIt.pageFaqs,
  },
  "/it/manutenzione-flotte-autonoleggio": {
    seo: carRentalFleetMaintenanceAppCopyIt.seo,
    faqs: carRentalFleetMaintenanceAppCopyIt.pageFaqs,
  },
  "/it/storico-manutenzione-auto-concessionari": {
    seo: vehicleMaintenanceAppForDealersCopyIt.seo,
    faqs: vehicleMaintenanceAppForDealersCopyIt.pageFaqs,
  },
};

export function getItProductPreviewJsonLd(path: string): Record<string, unknown>[] {
  if (path === "/it") {
    const str = landingStrings.it;
    return [
      {
        ...softwareApp(str.seoJsonLd.softwareAppDescription),
        image: "https://www.carcarediary.com/og-image.png",
        installUrl: "https://play.google.com/store/apps/details?id=com.carcarediary.app",
      },
      { "@context": "https://schema.org", "@type": "WebSite", name: "CarCare Diary", url: "https://www.carcarediary.com" },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "CarCare Diary",
        url: "https://www.carcarediary.com",
        email: "hello@carcarediary.com",
      },
      faqPage(str.landingFaq.items),
    ];
  }

  const product = PRODUCT_COPY_BY_PATH[path];
  const seo = getItProductPreviewSeo(path);
  if (!seo) {
    throw new Error(`No IT product preview SEO for path: ${path}`);
  }

  const description = product?.seo.jsonLdSoftwareDescription ?? seo.description;
  const software = softwareApp(description);
  if (product?.faqs.length) {
    return [software, faqPage(product.faqs)];
  }
  return [software];
}
