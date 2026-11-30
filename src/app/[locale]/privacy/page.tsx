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
}: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    title: locale === "en" ? "Privacy Policy" : "गोपनीयता नीति",
    description:
      locale === "en"
        ? "Privacy Policy for Karnali View Lodge website. Learn about how we handle your information."
        : "कर्णाली व्यू लज वेबसाइटको गोपनीयता नीति।",
    locale: locale as "en" | "ne",
    path: "/privacy",
    noIndex: true,
  });
}

export const instant = false;

interface PrivacyPageProps {
  params: Promise<{ locale: string }>;
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "privacy" });

  return (
    <>
      <SEOJsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", href: `/${locale}` },
          { name: t("title"), href: `/${locale}/privacy` },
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
                  Information We Collect
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  When you send a booking enquiry from a room page, {SITE_NAME}{" "}
                  stores your name, phone number, chosen dates, number of guests
                  and any message you add. We do not require user accounts or
                  process online payments.
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-heading text-xl font-semibold text-charcoal">
                  How We Use and Keep Your Details
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  We use these details only to reply to your enquiry and manage
                  your stay, including when you contact us by phone or WhatsApp.
                  They are kept on our own server, are only available to lodge
                  staff, and are never sold or shared for marketing. Contact us
                  at any time to correct or delete them.
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-heading text-xl font-semibold text-charcoal">
                  Analytics
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  We use privacy-friendly analytics to understand how visitors
                  use our website. This data is anonymized and does not include
                  personal information.
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-heading text-xl font-semibold text-charcoal">
                  Cookies
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  This website uses minimal cookies necessary for basic
                  functionality such as language preference. We do not use
                  tracking cookies.
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-heading text-xl font-semibold text-charcoal">
                  Contact Us
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  For any privacy-related questions, please contact us via phone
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
