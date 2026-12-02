import { Link, useLocation } from "react-router-dom";
import { Download } from "lucide-react";
import { AppStoreButton, GooglePlayButton } from "../landing/StoreButtons";
import {
  GUIDE_CTA_END_SUBTITLE,
  GUIDE_CTA_SUBTITLES,
  getGuideCta,
  guideSlugFromPath,
  type GuideCtaEntry,
  type GuideCtaImage,
  type GuideCtaKind,
} from "../../content/guideCta";
import { trackGuideCtaClick, type GuideCtaPlacement } from "../../lib/guideCtaTracking";
import addLogScreenshot from "../../assets/phone_screenshot_adding_log.png";
import { FR_BLOG_HUB_PATH, FR_SITE, isFrBlogSitePath } from "../../fr-poc/frSiteChrome";
import {
  DE_BLOG_HUB_PATH,
  DE_SITE,
  isDeBlogSitePath,
} from "../../de-poc/deSiteChrome";
import {
  ES_BLOG_HUB_PATH,
  ES_SITE,
  isEsBlogSitePath,
  isEsMarketingChromeEnabled,
} from "../../es-poc/esSiteChrome";
import {
  IT_BLOG_HUB_PATH,
  IT_SITE,
  isItBlogSitePath,
  isItMarketingChromeEnabled,
} from "../../it-poc/itSiteChrome";

const IMAGES: Record<GuideCtaImage, { src: string; alt: string }> = {
  log: { src: addLogScreenshot, alt: "CarCare Diary screen for adding a service log entry" },
};

const PRIMARY_GRADIENT = "linear-gradient(135deg, #0051E8 0%, #1E6AF5 60%, #367DFF 100%)";
const SECONDARY_GRADIENT = "linear-gradient(135deg, #0B2A73 0%, #0F46BF 100%)";

interface GuideDownloadCTAProps {
  /** "inline" is the primary banner (after the answer). "footer" is the compact end-of-article banner. */
  variant?: "inline" | "footer";
  /** Primary only. Wraps the banner in its own page-width section; use between top-level sections. */
  standalone?: boolean;
  /** Localized guides: explicit CTA copy (avoids global registration). */
  cta?: GuideCtaEntry;
  /** Slug sent to analytics; defaults to slug derived from the current path. */
  trackingSlug?: string;
}

const EN_DOWNLOAD_BADGE = "Download for free";
const FR_DOWNLOAD_BADGE = "Téléchargement gratuit";
const DE_DOWNLOAD_BADGE = "Kostenlos herunterladen";
const ES_DOWNLOAD_BADGE = "Descargar gratis";
const IT_DOWNLOAD_BADGE = "Scarica gratis";
const DE_CTA_IMAGE_ALT = "CarCare Diary: Wartungseintrag hinzufügen";
const DE_CTA_END_SUBTITLE =
  "Erfasse Wartungen und Kilometerstände und bewahre die Fahrzeughistorie auf dem Smartphone auf.";
const DE_CTA_SUBTITLES: Record<GuideCtaKind, string> = {
  interval:
    "Erfasse jede Wartung mit Datum und Kilometerstand und lass dich an anstehende Arbeiten erinnern.",
  replacement:
    "Speichere Teil, Datum, Kilometerstand und Notizen zu jedem Wechsel direkt auf dem Smartphone.",
  symptom:
    "Halte Reparaturen, Teile, Kilometerstand und Notizen an einem Ort fest, damit die Historie beim nächsten Werkstattbesuch bereitsteht.",
  records:
    "Erfasse jede Wartung, halte den Kilometerstand aktuell und teile die Historie mit einem Link.",
  checklist:
    "Mache aus jeder Kontrolle einen Eintrag mit Datum, Kilometerstand und Notizen und lass dich an anstehende Wartungen erinnern.",
};

function isFrBlogGuidePath(pathname: string): boolean {
  return isFrBlogSitePath(pathname) && pathname !== FR_BLOG_HUB_PATH;
}

function isDeBlogGuidePath(pathname: string): boolean {
  return isDeBlogSitePath(pathname) && pathname !== DE_BLOG_HUB_PATH;
}

function isEsBlogGuidePath(pathname: string): boolean {
  return (
    isEsMarketingChromeEnabled() &&
    isEsBlogSitePath(pathname) &&
    pathname !== ES_BLOG_HUB_PATH
  );
}

function isItBlogGuidePath(pathname: string): boolean {
  return (
    isItMarketingChromeEnabled() &&
    isItBlogSitePath(pathname) &&
    pathname !== IT_BLOG_HUB_PATH
  );
}

/** Direct store links with per-guide click tracking. White on the blue banners. */
function StoreButtons({
  slug,
  placement,
  locale,
}: {
  slug: string;
  placement: GuideCtaPlacement;
  locale: "en" | "fr" | "de" | "es" | "it";
}) {
  // White focus ring on blue. Stacked and full width on phones, side by side from 640px.
  const btn = "w-full sm:w-auto min-h-12 focus-visible:outline-white!";
  const fr = locale === "fr";
  const de = locale === "de";
  const es = locale === "es";
  const it = locale === "it";
  const iosAria = it
    ? IT_SITE.store.appStoreAria
    : es
    ? ES_SITE.store.appStoreAria
    : de
      ? DE_SITE.store.appStoreAria
      : fr
        ? "Télécharger gratuitement CarCare Diary sur l'App Store"
        : "Download CarCare Diary for free on the App Store";
  const playAria = it
    ? IT_SITE.store.playAria
    : es
    ? ES_SITE.store.playAria
    : de
      ? DE_SITE.store.playAria
      : fr
        ? "Télécharger gratuitement CarCare Diary sur Google Play"
        : "Download CarCare Diary for free on Google Play";
  // FR official badge kicker text (Apple fr-FR: "Disponible sur l'" / Google fr-FR: "Disponible sur")
  const iosKicker = it
    ? IT_SITE.store.appStoreKicker
    : es
    ? ES_SITE.store.appStoreKicker
    : de
      ? DE_SITE.store.appStoreKicker
      : fr
        ? "Disponible sur l'"
        : undefined;
  const playKicker = it
    ? IT_SITE.store.playKicker
    : es
    ? ES_SITE.store.playKicker
    : de
      ? DE_SITE.store.playKicker
      : fr
        ? "Disponible sur"
        : undefined;
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <AppStoreButton
        className={btn}
        ariaLabel={iosAria}
        kicker={iosKicker}
        onClick={() => trackGuideCtaClick(slug, placement, "app_store")}
      />
      <GooglePlayButton
        className={btn}
        ariaLabel={playAria}
        kicker={playKicker}
        onClick={() => trackGuideCtaClick(slug, placement, "google_play")}
      />
    </div>
  );
}

export function GuideDownloadCTA({
  variant = "inline",
  standalone = false,
  cta: ctaOverride,
  trackingSlug,
}: GuideDownloadCTAProps) {
  const { pathname } = useLocation();
  const pathSlug = guideSlugFromPath(pathname);
  const slug = trackingSlug ?? pathSlug;
  const entry = ctaOverride ?? getGuideCta(pathSlug);
  const isFooter = variant === "footer";
  const headingId = `guide-cta-${isFooter ? "end" : "main"}`;
  const frGuide = isFrBlogSitePath(pathname);
  const deGuide = isDeBlogSitePath(pathname);
  const esGuide = isEsMarketingChromeEnabled() && isEsBlogSitePath(pathname);
  const itGuide = isItMarketingChromeEnabled() && isItBlogSitePath(pathname);
  const frArticle = isFrBlogGuidePath(pathname);
  const deArticle = isDeBlogGuidePath(pathname);
  const esArticle = isEsBlogGuidePath(pathname);
  const itArticle = isItBlogGuidePath(pathname);
  const locale = itGuide ? "it" : esGuide ? "es" : deGuide ? "de" : frGuide ? "fr" : "en";
  const downloadBadge = itGuide
    ? IT_DOWNLOAD_BADGE
    : esGuide
    ? ES_DOWNLOAD_BADGE
    : deGuide
      ? DE_DOWNLOAD_BADGE
      : frGuide
        ? FR_DOWNLOAD_BADGE
        : EN_DOWNLOAD_BADGE;

  if (isFooter) {
    return (
      <section className="pt-10 pb-20 md:pt-14 md:pb-28 px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="max-w-[900px] mx-auto">
          <aside
            aria-labelledby={headingId}
            data-guide-cta="secondary"
            data-guide-slug={slug}
            className="rounded-2xl border border-[#367DFF]/60 px-5 py-5 md:px-7 md:py-6 text-white"
            style={{ background: SECONDARY_GRADIENT }}
          >
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
              <div className="min-w-0 md:flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9DC0FF]">
                  {downloadBadge}
                </p>
                <p id={headingId} className="mt-1 text-lg md:text-xl font-semibold leading-snug">
                  {entry.endHeadline}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                  {entry.endSubtitle ??
                    (deGuide ? DE_CTA_END_SUBTITLE : GUIDE_CTA_END_SUBTITLE)}
                </p>
              </div>
              <div className="md:shrink-0 md:w-[22rem]">
                <StoreButtons slug={slug} placement="secondary" locale={locale} />
              </div>
            </div>
          </aside>
          <div className="mt-6 text-center">
            <Link
              to={
                itArticle
                  ? IT_BLOG_HUB_PATH
                  : esArticle
                  ? ES_BLOG_HUB_PATH
                  : deArticle
                    ? DE_BLOG_HUB_PATH
                    : frArticle
                      ? FR_BLOG_HUB_PATH
                      : "/blog"
              }
              className="text-sm text-accent font-semibold hover:text-white transition-colors"
            >
              {itArticle
                ? IT_SITE.backToGuides
                : esArticle
                ? ES_SITE.backToGuides
                : deArticle
                  ? DE_SITE.backToGuides
                  : frArticle
                    ? FR_SITE.backToGuides
                    : "Back to Guides"}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const image = entry.image ? IMAGES[entry.image] : undefined;
  const imageAlt =
    entry.imageAlt ?? (deGuide ? DE_CTA_IMAGE_ALT : (image?.alt ?? ""));
  const banner = (
    <aside
      aria-labelledby={headingId}
      data-guide-cta="primary"
      data-guide-slug={slug}
      className={`relative overflow-hidden rounded-2xl text-white shadow-lg shadow-[#0051E8]/20 ${standalone ? "" : "my-8 md:my-10"}`}
      style={{ background: PRIMARY_GRADIENT }}
    >
      <div className="flex items-stretch">
        <div className="min-w-0 flex-1 px-5 py-6 sm:px-8 sm:py-8">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {downloadBadge}
          </p>
          <p
            id={headingId}
            className="mt-3 text-2xl md:text-[28px] font-semibold leading-tight"
          >
            {entry.headline}
          </p>
          <p className="mt-2 mb-5 max-w-[34rem] text-sm md:text-[1rem] leading-relaxed text-white">
            {entry.subtitle ??
              (deGuide ? DE_CTA_SUBTITLES[entry.kind] : GUIDE_CTA_SUBTITLES[entry.kind])}
          </p>
          <div className="sm:max-w-[22rem]">
            <StoreButtons slug={slug} placement="primary" locale={locale} />
          </div>
        </div>
        {image && (
          <div className="relative mr-6 md:mr-10 hidden sm:block w-40 md:w-48 shrink-0 self-end">
            <div className="h-44 md:h-52 overflow-hidden">
              <img
                src={image.src}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                width={1127}
                height={2296}
                className="w-full h-auto"
              />
            </div>
          </div>
        )}
      </div>
    </aside>
  );

  if (!standalone) return banner;

  return (
    <section className="px-6 sm:px-10 lg:px-16 xl:px-20">
      <div className="max-w-[900px] mx-auto">{banner}</div>
    </section>
  );
}
