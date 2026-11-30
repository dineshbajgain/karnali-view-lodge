import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import { generateBreadcrumbJsonLd } from "@/lib/seo";
import { ContactDetails } from "@/components/shared/ContactDetails";
import { GoogleReview } from "@/components/sections/GoogleReview";

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    title:
      locale === "en"
        ? "Contact Us | Location & Directions"
        : "सम्पर्क गर्नुहोस् | स्थान र दिशानिर्देश",
    description:
      locale === "en"
        ? "Contact Karnali View Lodge in Chisapani, Kailali. Call us, WhatsApp, or get directions. Located 78 km from Dhangadhi Airport."
        : "चिसापानी, कैलालीमा कर्णाली व्यू लजलाई सम्पर्क गर्नुहोस्। कल गर्नुहोस्, व्हाट्सएप गर्नुहोस्, वा दिशानिर्देश प्राप्त गर्नुहोस्।",
    locale: locale as "en" | "ne",
    path: "/contact",
  });
}

export const instant = false;

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "contact" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  return (
    <>
      <SEOJsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", href: `/${locale}` },
          { name: nav("contact"), href: `/${locale}/contact` },
        ])}
      />

      <section className="bg-soft-cream pt-28 pb-20 md:pb-28">
        <Container>
          <Breadcrumb items={[{ label: nav("contact") }]} className="mb-6" />
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
          <ContactDetails />
        </Container>
      </section>

      <GoogleReview />
    </>
  );
}
