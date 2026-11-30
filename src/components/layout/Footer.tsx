import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { Phone, MapPin, ExternalLink } from "lucide-react";
import {
  SITE_NAME,
  LODGE_PHONE,
  LODGE_PHONE_RAW,
  LODGE_FACEBOOK,
  LODGE_ADDRESS,
} from "@/lib/constants";
import { Container } from "@/components/shared/Container";

const CURRENT_YEAR = 2026;

export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as "en" | "ne";
  const year = CURRENT_YEAR;

  return (
    <footer className="bg-deep-forest text-white/90">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-heading text-2xl font-bold text-white">
              {SITE_NAME}
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/about", label: t("nav.about") },
                { href: "/rooms", label: t("nav.rooms") },
                { href: "/gallery", label: t("nav.gallery") },
                { href: "/facilities", label: t("nav.facilities") },
                { href: "/contact", label: t("nav.contact") },
                { href: "/blog", label: t("nav.blog") },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t("footer.contactInfo")}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${LODGE_PHONE_RAW}`}
                  className="flex items-start gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                  {LODGE_PHONE}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                {LODGE_ADDRESS[locale]}
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t("footer.followUs")}
            </h3>
            <div className="flex gap-3">
              <a
                href={LODGE_FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-river-teal"
                aria-label="Facebook"
              >
                <ExternalLink className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-white/50">
            {t("footer.copyright", { year })}
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-xs text-white/50 transition-colors hover:text-white/80"
            >
              {t("footer.privacy")}
            </Link>
            <Link
              href="/terms"
              className="text-xs text-white/50 transition-colors hover:text-white/80"
            >
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
