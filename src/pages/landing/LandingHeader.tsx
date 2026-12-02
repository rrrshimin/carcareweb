import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import {
  FR_BLOG_HUB_PATH,
  FR_HOME_PATH,
  FR_SITE,
  isFrBlogSitePath,
  isFrLocalizedMarketingPath,
} from "../../fr-poc/frSiteChrome";
import {
  DE_BLOG_HUB_PATH,
  DE_HOME_PATH,
  DE_SITE,
  isDeBlogSitePath,
  isDeLocalizedMarketingPath,
} from "../../de-poc/deSiteChrome";
import {
  ES_BLOG_HUB_PATH,
  ES_HOME_PATH,
  ES_SITE,
  isEsBlogSitePath,
  isEsLocalizedMarketingPath,
} from "../../es-poc/esSiteChrome";
import {
  IT_BLOG_HUB_PATH,
  IT_HOME_PATH,
  IT_SITE,
  isItBlogSitePath,
  isItLocalizedMarketingPath,
} from "../../it-poc/itSiteChrome";

const enNavLinks = [
  { to: "#features", label: "Features", hash: true },
  { to: "#how-it-works", label: "How It Works", hash: true },
  { to: "#faq", label: "FAQ", hash: true },
  { to: "/fleet-management-app", label: "For Business", hash: false },
] as const;

const frMarketingNavLinks = [
  { to: "#features", label: FR_SITE.header.features, hash: true },
  { to: "#how-it-works", label: FR_SITE.header.howItWorks, hash: true },
  { to: "#faq", label: FR_SITE.header.faq, hash: true },
  { to: "/fr/gestion-entretien-flotte", label: FR_SITE.header.forBusiness, hash: false },
] as const;

const deMarketingNavLinks = [
  { to: "#features", label: DE_SITE.header.features, hash: true },
  { to: "#how-it-works", label: DE_SITE.header.howItWorks, hash: true },
  { to: "#faq", label: DE_SITE.header.faq, hash: true },
  { to: "/de/fuhrparkmanagement-app", label: DE_SITE.header.forBusiness, hash: false },
] as const;

const esMarketingNavLinks = [
  { to: "#features", label: ES_SITE.header.features, hash: true },
  { to: "#how-it-works", label: ES_SITE.header.howItWorks, hash: true },
  { to: "#faq", label: ES_SITE.header.faq, hash: true },
  { to: "/es/gestion-mantenimiento-flotas", label: ES_SITE.header.forBusiness, hash: false },
] as const;

const itMarketingNavLinks = [
  { to: "#features", label: IT_SITE.header.features, hash: true },
  { to: "#how-it-works", label: IT_SITE.header.howItWorks, hash: true },
  { to: "#faq", label: IT_SITE.header.faq, hash: true },
  { to: "/it/gestione-manutenzione-flotte", label: IT_SITE.header.forBusiness, hash: false },
] as const;

const itBlogNavLinks = [
  { to: IT_BLOG_HUB_PATH, label: IT_SITE.header.guides, hash: false },
  ...itMarketingNavLinks,
] as const;

const esBlogNavLinks = [
  { to: ES_BLOG_HUB_PATH, label: ES_SITE.header.guides, hash: false },
  ...esMarketingNavLinks,
] as const;

const frBlogNavLinks = [
  { to: FR_BLOG_HUB_PATH, label: FR_SITE.header.guides, hash: false },
  ...frMarketingNavLinks,
] as const;

const deBlogNavLinks = [
  { to: DE_BLOG_HUB_PATH, label: DE_SITE.header.guides, hash: false },
  ...deMarketingNavLinks,
] as const;

export function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const frBlog = isFrBlogSitePath(pathname);
  const frMarketing = isFrLocalizedMarketingPath(pathname);
  const deBlog = isDeBlogSitePath(pathname);
  const deMarketing = isDeLocalizedMarketingPath(pathname);
  const esMarketing = isEsLocalizedMarketingPath(pathname);
  const esBlog = isEsBlogSitePath(pathname);
  const itMarketing = isItLocalizedMarketingPath(pathname);
  const itBlog = isItBlogSitePath(pathname);
  const fr = frMarketing;
  const navLinks = itMarketing
    ? itBlog
      ? itBlogNavLinks
      : itMarketingNavLinks
    : esMarketing
    ? esBlog
      ? esBlogNavLinks
      : esMarketingNavLinks
    : deMarketing
    ? deBlog
      ? deBlogNavLinks
      : deMarketingNavLinks
    : fr
      ? frBlog
        ? frBlogNavLinks
        : frMarketingNavLinks
      : enNavLinks;
  const downloadLabel = itMarketing
    ? IT_SITE.header.downloadApp
    : esMarketing
    ? ES_SITE.header.downloadApp
    : deMarketing
    ? DE_SITE.header.downloadApp
    : fr
      ? FR_SITE.header.downloadApp
      : "Download App";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollToSection = (hash: string) => {
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    } else if (itMarketing && pathname !== IT_HOME_PATH) {
      window.location.href = `${IT_HOME_PATH}${hash}`;
    } else if (esMarketing && pathname !== ES_HOME_PATH) {
      window.location.href = `${ES_HOME_PATH}${hash}`;
    } else if (deMarketing && pathname !== DE_HOME_PATH) {
      window.location.href = `${DE_HOME_PATH}${hash}`;
    } else if (frMarketing && pathname !== FR_HOME_PATH) {
      window.location.href = `${FR_HOME_PATH}${hash}`;
    } else if (!frMarketing && !deMarketing && !esMarketing && !itMarketing && pathname !== "/") {
      window.location.href = "/" + hash;
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 sm:px-10 lg:px-16 xl:px-20 ${
          scrolled || menuOpen
            ? "bg-base/95 border-b border-panel backdrop-blur-xl"
            : "bg-base/80 border-b border-transparent backdrop-blur-md"
        }`}
      >
        <div className="max-w-[1280px] mx-auto py-4 flex items-center justify-between">
          <Logo />

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              link.hash ? (
                <button
                  key={link.to}
                  onClick={() => scrollToSection(link.to)}
                  className="text-sm text-muted hover:text-white transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm transition-colors hover:text-white ${
                    pathname === link.to
                      ? "text-white font-medium"
                      : "text-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection("#download")}
              className="bg-brand hover:bg-brand/90 text-white text-sm font-normal px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              {downloadLabel}
            </button>
          </div>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded text-white transition-colors cursor-pointer"
            aria-label={
              menuOpen
                ? itMarketing
                  ? IT_SITE.header.closeMenu
                  : esMarketing
                  ? ES_SITE.header.closeMenu
                  : deMarketing
                  ? DE_SITE.header.closeMenu
                  : fr
                    ? FR_SITE.header.closeMenu
                    : "Close menu"
                : itMarketing
                  ? IT_SITE.header.openMenu
                  : esMarketing
                  ? ES_SITE.header.openMenu
                  : deMarketing
                  ? DE_SITE.header.openMenu
                  : fr
                    ? FR_SITE.header.openMenu
                    : "Open menu"
            }
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col md:hidden bg-base font-sans">
          <div className="pt-20 px-6 flex flex-col flex-1">
            <nav className="flex flex-col gap-2 mt-4">
              {navLinks.map((link) =>
                link.hash ? (
                  <button
                    key={link.to}
                    onClick={() => scrollToSection(link.to)}
                    className="text-xl py-3 px-4 rounded-lg text-left text-muted hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={`text-xl py-3 px-4 rounded-lg transition-colors ${
                      pathname === link.to
                        ? "text-white font-semibold bg-brand/10"
                        : "text-muted"
                    }`}
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="mt-8 pt-8 border-t border-panel">
              <button
                onClick={() => scrollToSection("#download")}
                className="w-full bg-brand text-white text-base font-normal py-3 rounded-lg cursor-pointer"
              >
                {downloadLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
