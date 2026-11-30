import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo";
import { SITE_NAME } from "@/lib/constants";
import { Hero } from "@/components/sections/Hero";

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    title: `${SITE_NAME} | Premium Lodge in Chisapani, Kailali | River Views & Nepali Hospitality`,
    description:
      locale === "en"
        ? "Experience breathtaking Karnali River views, comfortable AC rooms, and traditional Nepali hospitality at Karnali View Lodge in Chisapani, Kailali."
        : "कर्णाली नदीको मनमोहक दृश्य, आरामदायी वातानुकूलित कोठा र चिसापानी, कैलालीमा कर्णाली व्यू लजमा परम्परागत नेपाली आतिथ्य अनुभव गर्नुहोस्।",
    locale: locale as "en" | "ne",
  });
}
import { Introduction } from "@/components/sections/Introduction";
import { FeaturedRooms } from "@/components/sections/FeaturedRooms";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FacilitiesSection } from "@/components/sections/Facilities";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Attractions } from "@/components/sections/Attractions";
import { Testimonials } from "@/components/sections/Testimonials";
import { GoogleReview } from "@/components/sections/GoogleReview";
import { LocationMap } from "@/components/sections/LocationMap";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import { generateLodgingBusinessJsonLd } from "@/lib/seo";

export const instant = false;

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <SEOJsonLd data={generateLodgingBusinessJsonLd()} />
      <Hero />
      <Introduction />
      <FeaturedRooms />
      <WhyChooseUs />
      <FacilitiesSection />
      <GalleryPreview />
      <Attractions />
      <Testimonials />
      <GoogleReview />
      <LocationMap />
      <BookingCTA />
    </>
  );
}
