import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SITE_NAME } from "@/lib/constants";

export const instant = false;

interface PrivacyPageProps {
  params: Promise<{ locale: string }>;
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "privacy" });

  return (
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

          <div className="prose prose-lg max-w-none rounded-2xl bg-white p-8 shadow-sm">
            <h2>Information We Collect</h2>
            <p>
              {SITE_NAME} does not collect personal information through this
              website. We do not require user accounts, store booking data, or
              process online payments.
            </p>

            <h2>Contact Information</h2>
            <p>
              When you contact us via phone or WhatsApp to make a booking
              enquiry, we may collect your name, phone number, and booking
              preferences to process your reservation request.
            </p>

            <h2>Analytics</h2>
            <p>
              We use privacy-friendly analytics to understand how visitors use
              our website. This data is anonymized and does not include personal
              information.
            </p>

            <h2>Cookies</h2>
            <p>
              This website uses minimal cookies necessary for basic
              functionality such as language preference. We do not use tracking
              cookies.
            </p>

            <h2>Contact Us</h2>
            <p>
              For any privacy-related questions, please contact us via phone or
              WhatsApp.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
