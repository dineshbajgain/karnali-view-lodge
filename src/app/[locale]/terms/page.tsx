import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import { SITE_NAME } from "@/lib/constants";

export async function generateMetadata({
  params,
}: TermsPageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    title: locale === "en" ? "Terms of Service" : "सेवाका सर्तहरू",
    description:
      locale === "en"
        ? "Terms of Service for Karnali View Lodge website. Booking enquiries, pricing, and property rules."
        : "कर्णाली व्यू लज वेबसाइटका सेवाका सर्तहरू।",
    locale: locale as "en" | "ne",
    path: "/terms",
    noIndex: true,
  });
}

export const instant = false;

interface TermsPageProps {
  params: Promise<{ locale: string }>;
}

export default async function TermsPage({ params }: TermsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "terms" });

  return (
    <>
      <SEOJsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", href: `/${locale}` },
          { name: t("title"), href: `/${locale}/terms` },
        ])}
      />

      <section className="bg-soft-cream pt-28 pb-20 md:pb-28">
        <Container>
          <Breadcrumb items={[{ label: t("title") }]} className="mb-6" />

          <div className="mx-auto max-w-3xl">
            <h1 className="mb-4 font-heading text-3xl font-semibold text-charcoal sm:text-4xl">
              {t("title")}
            </h1>
            <p className="mb-8 text-sm text-muted-foreground">
              {t("lastUpdated", { date: "November 2026" })}
            </p>

            <div className="max-w-none space-y-8 rounded-2xl bg-white p-8 shadow-sm">
              <div>
                <h2 className="mb-3 font-heading text-xl font-semibold text-charcoal">
                  Booking Enquiries
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  This website provides a booking enquiry interface only. No
                  reservations are confirmed through the website. All bookings
                  must be confirmed by directly contacting {SITE_NAME} via phone
                  or WhatsApp.
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-heading text-xl font-semibold text-charcoal">
                  Availability
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  Room availability shown on this website is indicative. Actual
                  availability is confirmed when you contact the lodge directly.
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-heading text-xl font-semibold text-charcoal">
                  Pricing
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  Prices displayed on this website are subject to change without
                  notice. Please confirm current pricing when making your
                  booking enquiry.
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-heading text-xl font-semibold text-charcoal">
                  Check-in and Check-out
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  Standard check-in time is 2:00 PM and check-out time is 11:00
                  AM. Early check-in or late check-out may be available upon
                  request.
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-heading text-xl font-semibold text-charcoal">
                  Property Rules
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  {SITE_NAME} is a smoke-free property. Guests are expected to
                  respect the property and other guests during their stay.
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-heading text-xl font-semibold text-charcoal">
                  Contact
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  For questions about these terms, please contact us via phone
                  or WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
