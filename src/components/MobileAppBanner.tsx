import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { X } from "lucide-react";
import logoSrc from "../assets/logo.png";
import { FR_SITE, isFrLocalizedMarketingPath } from "../fr-poc/frSiteChrome";
import { DE_SITE, isDeLocalizedMarketingPath } from "../de-poc/deSiteChrome";
import { ES_SITE, isEsLocalizedMarketingPath } from "../es-poc/esSiteChrome";
import { IT_SITE, isItLocalizedMarketingPath } from "../it-poc/itSiteChrome";

const DISMISS_KEY = "ccd_mobile_banner_dismissed_at";
const DISMISS_COOLDOWN_MS = 1000 * 60 * 60 * 24 * 7;

const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.carcarediary.app";
const APP_STORE_URL =
  "https://apps.apple.com/us/app/carcare-diary-log/id6762228595";

type Platform = "ios" | "android" | null;

function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return null;

  const ua = navigator.userAgent || "";
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);

  if (isIOS) return "ios";
  if (isAndroid) return "android";
  return null;
}

function isIOSSafari(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isSafari =
    /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
  return isIOS && isSafari;
}

const FLEET_LOCALE_PATHS = new Set(["/fleet-us", "/fleet-uk", "/fleet-fr"]);

export function MobileAppBanner() {
  const { pathname } = useLocation();
  const it = isItLocalizedMarketingPath(pathname);
  const es = !it && isEsLocalizedMarketingPath(pathname);
  const de = !it && !es && isDeLocalizedMarketingPath(pathname);
  const fr = !it && !es && !de && isFrLocalizedMarketingPath(pathname);
  const [platform, setPlatform] = useState<Platform>(null);
  const [show, setShow] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);
  const visible = !FLEET_LOCALE_PATHS.has(pathname) && show && !!platform;

  useEffect(() => {
    const detected = detectPlatform();
    if (!detected) return;

    if (detected === "ios" && isIOSSafari()) return;

    try {
      const dismissedAt = window.localStorage.getItem(DISMISS_KEY);
      if (dismissedAt) {
        const diff = Date.now() - Number(dismissedAt);
        if (!Number.isNaN(diff) && diff < DISMISS_COOLDOWN_MS) return;
      }
    } catch {
      // localStorage may be unavailable; fall through and show banner
    }

    setPlatform(detected);
    setShow(true);
  }, []);

  // The banner is fixed at the top, so push the fixed site header and page down by its height (see index.css).
  useEffect(() => {
    const el = bannerRef.current;
    if (!visible || !el) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--app-banner-h", `${el.offsetHeight}px`);
    update();
    root.setAttribute("data-app-banner", "");
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.removeAttribute("data-app-banner");
      root.style.removeProperty("--app-banner-h");
    };
  }, [visible]);

  if (!visible || !platform) return null;

  const storeUrl = platform === "ios" ? APP_STORE_URL : PLAY_URL;
  const storeLabel = platform === "ios" ? "App Store" : "Google Play";

  function dismiss() {
    try {
      window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // ignore
    }
    setShow(false);
  }

  return (
    <div
      ref={bannerRef}
      className="fixed inset-x-0 top-0 z-[100] border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 md:hidden"
      role="complementary"
      aria-label={
        it
          ? IT_SITE.mobileBanner.title
          : es
          ? ES_SITE.mobileBanner.title
          : de
          ? DE_SITE.mobileBanner.title
          : fr
            ? FR_SITE.mobileBanner.ariaLabel
            : "Get the CarCare Diary app"
      }
    >
      <div className="flex items-center gap-3 px-3 py-2">
        <button
          type="button"
          onClick={dismiss}
          aria-label={
            it
              ? IT_SITE.mobileBanner.dismiss
              : es
              ? ES_SITE.mobileBanner.dismiss
              : de
                ? DE_SITE.mobileBanner.dismiss
                : fr
                  ? FR_SITE.mobileBanner.dismiss
                  : "Dismiss"
          }
          className="-ml-1 flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 active:bg-gray-200"
        >
          <X className="h-4 w-4" />
        </button>

        <img
          src={logoSrc}
          alt=""
          className="h-10 w-10 rounded-lg object-contain"
        />

        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold leading-tight text-gray-900">
            CarCare Diary
          </p>
          <p className="truncate text-[11px] leading-tight text-gray-500">
            {it
              ? platform === "ios"
                ? IT_SITE.mobileBanner.freeOnAppStore
                : IT_SITE.mobileBanner.freeOnPlay
              : es
              ? platform === "ios"
                ? ES_SITE.mobileBanner.freeOnAppStore
                : ES_SITE.mobileBanner.freeOnPlay
              : de
              ? platform === "ios"
                ? DE_SITE.mobileBanner.freeOnAppStore
                : DE_SITE.mobileBanner.freeOnPlay
              : fr
                ? FR_SITE.mobileBanner.freeOn(storeLabel)
                : `Free — on ${storeLabel}`}
          </p>
        </div>

        <a
          href={storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-blue-600 px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-blue-700 active:bg-blue-800"
        >
          {it
            ? IT_SITE.mobileBanner.get
            : es
              ? ES_SITE.mobileBanner.get
              : de
                ? DE_SITE.mobileBanner.get
                : fr
                  ? FR_SITE.mobileBanner.get
                  : "Get"}
        </a>
      </div>
    </div>
  );
}

export default MobileAppBanner;
