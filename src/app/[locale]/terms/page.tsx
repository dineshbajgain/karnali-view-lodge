import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SITE_NAME } from "@/lib/constants";

export const instant = false;

interface TermsPageProps {
  params: Promise<{ locale: string }>;
}

export default async function TermsPage({ params }: TermsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "terms" });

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
            <h2>Booking Enquiries</h2>
            <p>
              This website provides a booking enquiry interface only. No
              reservations are confirmed through the website.
              All bookings must be confirmed by directly contacting {SITE_NAME}{" "}
              via phone or WhatsApp.
            </p>

            <h2>Availability</h2>
            <p>
              Room availability shown on this website is indicative. Actual
              availability is confirmed when you contact the lodge directly.
            </p>

            <h2>Pricing</h2>
            <p>
              Prices displayed on this website are subject to change without
              notice. Please confirm current pricing when making your booking
              enquiry.
            </p>

            <h2>Check-in and Check-out</h2>
            <p>
              Standard check-in time is 2:00 PM and check-out time is 11:00 AM.
              Early check-in or late check-out may be available upon request.
            </p>

            <h2>Property Rules</h2>
            <p>
              {SITE_NAME} is a smoke-free property. Guests are expected to
              respect the property and other guests during their stay.
            </p>

            <h2>Contact</h2>
            <p>
              For questions about these terms, please contact us via phone or
              WhatsApp.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
