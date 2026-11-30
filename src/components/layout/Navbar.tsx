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
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  const navBackground = isScrolled || !isHome
    ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-warm-sand/50"
    : "bg-transparent";

  const textColor = isScrolled || !isHome ? "text-charcoal" : "text-white";
  const logoColor = isScrolled || !isHome ? "text-deep-forest" : "text-white";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        navBackground
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span
            className={cn(
              "font-heading text-xl font-bold tracking-tight transition-colors sm:text-2xl",
              logoColor
            )}
          >
            {SITE_NAME}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  textColor,
                  isActive
                    ? "text-river-teal"
                    : "hover:text-river-teal"
                )}
              >
                {t(link.labelKey)}
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher isScrolled={isScrolled} isHome={isHome} />
          <a
            href={`tel:${LODGE_PHONE_RAW}`}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              textColor,
              "hover:text-river-teal"
            )}
            aria-label={t("nav.callNow")}
          >
            <Phone className="h-4 w-4" />
            <span className="hidden xl:inline">{t("nav.callNow")}</span>
          </a>
          <Link
            href="/rooms"
            className="rounded-lg bg-river-teal px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-river-teal-dark hover:shadow-md"
          >
            {t("nav.bookNow")}
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${LODGE_PHONE_RAW}`}
            className={cn(
              "flex items-center justify-center rounded-full p-2 transition-colors",
              textColor,
              "hover:bg-white/10"
            )}
            aria-label={t("nav.callNow")}
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "flex items-center justify-center rounded-full p-2 transition-colors",
              textColor,
              "hover:bg-white/10"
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
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-0 z-40 bg-white lg:hidden"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between px-4 py-4 sm:px-6">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-heading text-xl font-bold text-deep-forest"
                >
                  {SITE_NAME}
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-full p-2 text-charcoal hover:bg-soft-cream"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                <div className="space-y-1">
                  {NAV_LINKS.map((link) => {
                    const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "block rounded-lg px-4 py-3 text-lg font-medium transition-colors",
                          isActive
                            ? "bg-river-teal/10 text-river-teal"
                            : "text-charcoal hover:bg-soft-cream"
                        )}
                      >
                        {t(link.labelKey)}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-warm-sand p-4 sm:px-6">
                <div className="mb-3">
                  <LanguageSwitcher isScrolled={true} isHome={false} />
                </div>
                <Link
                  href="/rooms"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full rounded-lg bg-river-teal px-5 py-3 text-center text-base font-semibold text-white transition-all hover:bg-river-teal-dark"
                >
                  {t("nav.bookNow")}
                </Link>
                <a
                  href={`tel:${LODGE_PHONE_RAW}`}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-river-teal px-5 py-3 text-base font-semibold text-river-teal transition-all hover:bg-river-teal/5"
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
