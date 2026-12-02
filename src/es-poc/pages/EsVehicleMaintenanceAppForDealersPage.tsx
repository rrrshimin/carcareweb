import { useMemo } from "react";
import { mergeEsAlternatesForSsg } from "../esPublishing";
import { getEsProductPreviewSeo } from "../esProductPreviewMeta";
import { usePageSeo } from "../../lib/usePageSeo";
import { ProductPageShell } from "../../pages/product/ProductPageShell";
import { VehicleMaintenanceAppForDealersView } from "../../pages/product/vehicleMaintenanceAppForDealers/VehicleMaintenanceAppForDealersView";
import { vehicleMaintenanceAppForDealersCopyEs } from "../../pages/product/vehicleMaintenanceAppForDealers/copyEs";

const JSON_LD_BASE = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "CarCare Diary",
    url: "https://www.carcarediary.com",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "iOS, Android",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
] as const;

export default function EsVehicleMaintenanceAppForDealersPage() {
  const copy = vehicleMaintenanceAppForDealersCopyEs;
  const jsonLd = useMemo(
    () => [
      { ...JSON_LD_BASE[0], description: copy.seo.jsonLdSoftwareDescription },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: copy.pageFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
    [copy.pageFaqs, copy.seo.jsonLdSoftwareDescription],
  );

  const baseSeo = getEsProductPreviewSeo(copy.seo.path)!;
  const seo = mergeEsAlternatesForSsg({ ...baseSeo, jsonLd });

  usePageSeo({
    title: seo.title,
    description: seo.description,
    path: seo.path,
    lang: seo.lang,
    ogLocale: seo.ogLocale,
    alternates: seo.alternates,
    jsonLd: seo.jsonLd,
    noindex: Boolean(import.meta.env.VITE_ES_POC),
  });

  return (
    <ProductPageShell>
      <VehicleMaintenanceAppForDealersView copy={copy} />
    </ProductPageShell>
  );
}
