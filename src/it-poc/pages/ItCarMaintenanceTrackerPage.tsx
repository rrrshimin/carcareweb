import { useMemo } from "react";
import { mergeItAlternatesForSsg } from "../itPublishing";
import { getItProductPreviewSeo } from "../itProductPreviewMeta";
import { usePageSeo } from "../../lib/usePageSeo";
import { ProductPageShell } from "../../pages/product/ProductPageShell";
import { CarMaintenanceTrackerView } from "../../pages/product/carMaintenanceTracker/CarMaintenanceTrackerView";
import { carMaintenanceTrackerCopyIt } from "../../pages/product/carMaintenanceTracker/copyIt";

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

export default function ItCarMaintenanceTrackerPage() {
  const copy = carMaintenanceTrackerCopyIt;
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

  const baseSeo = getItProductPreviewSeo(copy.seo.path)!;
  const seo = mergeItAlternatesForSsg({ ...baseSeo, jsonLd });

  usePageSeo({
    title: seo.title,
    description: seo.description,
    path: seo.path,
    lang: seo.lang,
    ogLocale: seo.ogLocale,
    alternates: seo.alternates,
    jsonLd: seo.jsonLd,
    noindex: Boolean(import.meta.env.VITE_IT_POC),
  });

  return (
    <ProductPageShell>
      <CarMaintenanceTrackerView copy={copy} />
    </ProductPageShell>
  );
}
