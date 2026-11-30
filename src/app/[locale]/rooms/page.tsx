import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import { generateBreadcrumbJsonLd } from "@/lib/seo";
import { RoomListing } from "@/components/rooms/RoomListing";

export async function generateMetadata({
  params,
}: RoomsPageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    title:
      locale === "en"
        ? "Rooms & Accommodation"
        : "कोठा र आवास",
    description:
      locale === "en"
        ? "Explore comfortable AC rooms with Karnali River views, private balconies, and modern amenities at Karnali View Lodge in Chisapani, Kailali."
        : "चिसापानी, कैलालीमा कर्णाली व्यू लजमा कर्णाली नदीको दृश्य, निजी बालकनी र आधुनिक सुविधासहित आरामदायी वातानुकूलित कोठाहरू अन्वेषण गर्नुहोस्।",
    locale: locale as "en" | "ne",
    path: "/rooms",
  });
}

export const instant = false;

interface RoomsPageProps {
  params: Promise<{ locale: string }>;
}

export default async function RoomsPage({ params }: RoomsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "rooms" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  return (
    <>
      <SEOJsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", href: `/${locale}` },
          { name: nav("rooms"), href: `/${locale}/rooms` },
        ])}
      />

      <section className="bg-soft-cream pt-28 pb-20 md:pb-28">
        <Container>
          <Breadcrumb items={[{ label: nav("rooms") }]} className="mb-6" />
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
          <RoomListing />
        </Container>
      </section>
    </>
  );
}
