"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { SITE_NAME, LODGE_PHONE_RAW, NAV_LINKS } from "@/lib/constants";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const t = useTranslations();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const isTransparent = !isScrolled && isHome;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isTransparent
          ? "bg-transparent"
          : "bg-white/95 shadow-sm backdrop-blur-md"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg transition-colors duration-300",
              isTransparent
                ? "bg-white/15 backdrop-blur-sm"
                : "bg-river-teal/10"
            )}
          >
            <span
              className={cn(
                "font-heading text-lg font-bold leading-none transition-colors duration-300",
                isTransparent ? "text-white" : "text-river-teal"
              )}
            >
              K
            </span>
          </div>
          <div className="flex flex-col">
            <span
              className={cn(
                "font-heading text-base font-semibold leading-tight tracking-tight transition-colors duration-300 sm:text-lg",
                isTransparent ? "text-white" : "text-charcoal"
              )}
            >
              {SITE_NAME}
            </span>
            <span
              className={cn(
                "hidden text-[10px] font-medium uppercase tracking-[0.15em] transition-colors duration-300 sm:block",
                isTransparent ? "text-white/60" : "text-muted-foreground"
              )}
            >
              Chisapani, Kailali
            </span>
          </div>
        </Link>

        {/* Desktop Navigation — centered */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-300",
                  isTransparent
                    ? isActive
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                    : isActive
                      ? "text-river-teal"
                      : "text-charcoal/70 hover:text-charcoal"
                )}
              >
                {t(link.labelKey)}
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className={cn(
                      "absolute bottom-0 left-4 right-4 h-[2px] rounded-full",
                      isTransparent ? "bg-white" : "bg-river-teal"
                    )}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher isScrolled={isScrolled} isHome={isHome} />

          <div
            className={cn(
              "mx-1 h-5 w-px",
              isTransparent ? "bg-white/20" : "bg-warm-sand"
            )}
          />

          <a
            href={`tel:${LODGE_PHONE_RAW}`}
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-300",
              isTransparent
                ? "text-white/80 hover:bg-white/10 hover:text-white"
                : "text-charcoal/70 hover:bg-soft-cream hover:text-charcoal"
            )}
            aria-label={t("nav.callNow")}
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{t("nav.callNow")}</span>
          </a>

          <Link
            href="/rooms"
            className="rounded-full bg-river-teal px-6 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:bg-river-teal-dark hover:shadow-lg"
          >
            {t("nav.bookNow")}
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <a
            href={`tel:${LODGE_PHONE_RAW}`}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300",
              isTransparent
                ? "text-white hover:bg-white/10"
                : "text-charcoal hover:bg-soft-cream"
            )}
            aria-label={t("nav.callNow")}
          >
            <Phone className="h-[18px] w-[18px]" />
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300",
              isTransparent
                ? "text-white hover:bg-white/10"
                : "text-charcoal hover:bg-soft-cream"
            )}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-0 z-40 bg-white lg:hidden"
          >
            <div className="flex h-full flex-col">
              {/* Mobile Header */}
              <div className="flex items-center justify-between border-b border-warm-sand/50 px-5 py-4 sm:px-8">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-river-teal/10">
                    <span className="font-heading text-lg font-bold leading-none text-river-teal">
                      K
                    </span>
                  </div>
                  <span className="font-heading text-lg font-semibold text-charcoal">
                    {SITE_NAME}
                  </span>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-soft-cream"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="flex-1 overflow-y-auto px-5 py-8 sm:px-8">
                <div className="space-y-1">
                  {NAV_LINKS.map((link, i) => {
                    const isActive = pathname.startsWith(link.href);
                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={cn(
                            "block rounded-xl px-4 py-4 text-lg font-medium transition-colors",
                            isActive
                              ? "bg-river-teal/10 text-river-teal"
                              : "text-charcoal hover:bg-soft-cream"
                          )}
                        >
                          {t(link.labelKey)}
                        </Link>
                      </motion.div>
                    );
                  })}

                  {/* Secondary links in mobile */}
                  <div className="mt-6 border-t border-warm-sand/50 pt-6">
                    <p className="mb-3 px-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      More
                    </p>
                    {[
                      { href: "/gallery", labelKey: "nav.gallery" },
                      { href: "/facilities", labelKey: "nav.facilities" },
                      { href: "/blog", labelKey: "nav.blog" },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block rounded-xl px-4 py-3 text-base text-charcoal/70 transition-colors hover:bg-soft-cream hover:text-charcoal"
                      >
                        {t(link.labelKey)}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Footer Actions */}
              <div className="border-t border-warm-sand/50 p-5 sm:px-8">
                <div className="mb-4">
                  <LanguageSwitcher isScrolled={true} isHome={false} />
                </div>
                <Link
                  href="/rooms"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full rounded-xl bg-river-teal px-5 py-3.5 text-center text-base font-semibold text-white transition-all hover:bg-river-teal-dark"
                >
                  {t("nav.bookNow")}
                </Link>
                <a
                  href={`tel:${LODGE_PHONE_RAW}`}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-river-teal px-5 py-3.5 text-base font-semibold text-river-teal transition-all hover:bg-river-teal/5"
                >
                  <Phone className="h-4 w-4" />
                  {t("nav.callNow")}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
