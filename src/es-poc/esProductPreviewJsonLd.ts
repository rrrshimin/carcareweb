import { landingStrings } from "../pages/landing/landingStrings";
import { carMaintenanceTrackerCopyEs } from "../pages/product/carMaintenanceTracker/copyEs";
import { carServiceHistoryCopyEs } from "../pages/product/carServiceHistory/copyEs";
import { carServiceHistoryAppCopyEs } from "../pages/product/carServiceHistoryApp/copyEs";
import { vehicleMaintenanceLogCopyEs } from "../pages/product/vehicleMaintenanceLog/copyEs";
import { vehicleServiceReminderCopyEs } from "../pages/product/vehicleServiceReminder/copyEs";
import { shareCarMaintenanceHistoryCopyEs } from "../pages/product/shareCarMaintenanceHistory/copyEs";
import { howCarCareDiaryWorksCopyEs } from "../pages/product/howCarCareDiaryWorks/copyEs";
import { fleetManagementAppCopyEs } from "../pages/product/fleetManagementApp/copyEs";
import { fleetMaintenanceAppCopyEs } from "../pages/product/fleetMaintenanceApp/copyEs";
import { smallBusinessFleetManagementAppCopyEs } from "../pages/product/smallBusinessFleetManagementApp/copyEs";
import { carRentalFleetMaintenanceAppCopyEs } from "../pages/product/carRentalFleetMaintenanceApp/copyEs";
import { vehicleMaintenanceAppForDealersCopyEs } from "../pages/product/vehicleMaintenanceAppForDealers/copyEs";
import { getEsProductPreviewSeo } from "./esProductPreviewMeta";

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

type ProductEsCopy = {
  seo: { jsonLdSoftwareDescription: string };
  faqs: readonly { question: string; answer: string }[];
};

const PRODUCT_COPY_BY_PATH: Record<string, ProductEsCopy> = {
  "/es/app-mantenimiento-coche": {
    seo: carMaintenanceTrackerCopyEs.seo,
    faqs: carMaintenanceTrackerCopyEs.pageFaqs,
  },
  "/es/historial-mantenimiento-coche": {
    seo: carServiceHistoryCopyEs.seo,
    faqs: carServiceHistoryCopyEs.pageFaqs,
  },
  "/es/app-historial-mantenimiento-coche": {
    seo: carServiceHistoryAppCopyEs.seo,
    faqs: carServiceHistoryAppCopyEs.pageFaqs,
  },
  "/es/registro-mantenimiento-vehiculo": {
    seo: vehicleMaintenanceLogCopyEs.seo,
    faqs: vehicleMaintenanceLogCopyEs.faq.items,
  },
  "/es/recordatorios-mantenimiento-coche": {
    seo: vehicleServiceReminderCopyEs.seo,
    faqs: vehicleServiceReminderCopyEs.pageFaqs,
  },
  "/es/compartir-historial-mantenimiento-coche": {
    seo: shareCarMaintenanceHistoryCopyEs.seo,
    faqs: shareCarMaintenanceHistoryCopyEs.pageFaqs,
  },
  "/es/como-funciona-carcare-diary": {
    seo: howCarCareDiaryWorksCopyEs.seo,
    faqs: howCarCareDiaryWorksCopyEs.pageFaqs,
  },
  "/es/gestion-mantenimiento-flotas": {
    seo: fleetManagementAppCopyEs.seo,
    faqs: fleetManagementAppCopyEs.pageFaqs,
  },
  "/es/app-mantenimiento-flotas": {
    seo: fleetMaintenanceAppCopyEs.seo,
    faqs: fleetMaintenanceAppCopyEs.pageFaqs,
  },
  "/es/mantenimiento-vehiculos-pequenas-empresas": {
    seo: smallBusinessFleetManagementAppCopyEs.seo,
    faqs: smallBusinessFleetManagementAppCopyEs.pageFaqs,
  },
  "/es/mantenimiento-flotas-alquiler-coches": {
    seo: carRentalFleetMaintenanceAppCopyEs.seo,
    faqs: carRentalFleetMaintenanceAppCopyEs.pageFaqs,
  },
  "/es/historial-mantenimiento-vehiculos-compraventa": {
    seo: vehicleMaintenanceAppForDealersCopyEs.seo,
    faqs: vehicleMaintenanceAppForDealersCopyEs.pageFaqs,
  },
};

export function getEsProductPreviewJsonLd(path: string): Record<string, unknown>[] {
  if (path === "/es") {
    const str = landingStrings.es;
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
  const seo = getEsProductPreviewSeo(path);
  if (!seo) {
    throw new Error(`No ES product preview SEO for path: ${path}`);
  }

  const description = product?.seo.jsonLdSoftwareDescription ?? seo.description;
  const software = softwareApp(description);
  if (product?.faqs.length) {
    return [software, faqPage(product.faqs)];
  }
  return [software];
}
