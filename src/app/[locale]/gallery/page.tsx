import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export async function generateMetadata({
  params,
}: GalleryPageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    title:
      locale === "en"
        ? "Photos — Rooms, River Views & Surroundings"
        : "तस्बिरहरू — कोठा, नदी दृश्य र वरपर",
    description:
      locale === "en"
        ? "See photos of Karnali View Lodge in Chisapani — river view rooms, the Karnali Bridge, restaurant, lush green surroundings, and guest experiences."
        : "चिसापानीमा कर्णाली व्यू लजका तस्बिरहरू हेर्नुहोस् — नदी दृश्य कोठा, कर्णाली पुल, रेस्टुरेन्ट, हरियो वातावरण र पाहुनाको अनुभव।",
    locale: locale as "en" | "ne",
    path: "/gallery",
  });
}

export const instant = false;

interface GalleryPageProps {
  params: Promise<{ locale: string }>;
}

export default async function GalleryPage({ params }: GalleryPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "gallery" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  return (
    <>
      <SEOJsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", href: `/${locale}` },
          { name: nav("gallery"), href: `/${locale}/gallery` },
        ])}
      />

      <section className="bg-soft-cream pt-28 pb-20 md:pb-28">
        <Container>
          <Breadcrumb items={[{ label: nav("gallery") }]} className="mb-6" />
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
          <GalleryGrid />
        </Container>
      </section>
    </>
  );
}
