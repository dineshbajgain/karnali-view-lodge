import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, LODGE_PHONE_RAW, LODGE_COORDINATES, LODGE_RATING, LODGE_REVIEW_COUNT } from "./constants";
import type { Locale } from "@/types";

interface PageMetadataParams {
  title: string;
  description: string;
  locale: Locale;
  path?: string;
  images?: string[];
}

export function generatePageMetadata({
  title,
  description,
  locale,
  path = "",
  images,
}: PageMetadataParams): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;
  const alternateLocale = locale === "en" ? "ne" : "en";
  const alternateUrl = `${SITE_URL}/${alternateLocale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}/en${path}`,
        ne: `${SITE_URL}/ne${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: locale === "en" ? "en_US" : "ne_NP",
      alternateLocale: locale === "en" ? "ne_NP" : "en_US",
      type: "website",
      images: images ?? [`${SITE_URL}/og/default.jpg`],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images ?? [`${SITE_URL}/og/default.jpg`],
    },
    other: {
      "link-alternate-hreflang-x-default": `${SITE_URL}/en${path}`,
      [`link-alternate-hreflang-${alternateLocale}`]: alternateUrl,
    },
  };
}

export function generateLodgingBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: SITE_NAME,
    description:
      "Premium lodge in Chisapani, Kailali with scenic Karnali River views, comfortable AC rooms, and traditional Nepali hospitality.",
    url: SITE_URL,
    telephone: LODGE_PHONE_RAW,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Chisapani",
      addressLocality: "Kailali",
      addressRegion: "Sudurpashchim Province",
      postalCode: "10900",
      addressCountry: "NP",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: LODGE_COORDINATES.lat,
      longitude: LODGE_COORDINATES.lng,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: LODGE_RATING,
      reviewCount: LODGE_REVIEW_COUNT,
      bestRating: 5,
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
      { "@type": "LocationFeatureSpecification", name: "Restaurant", value: true },
      { "@type": "LocationFeatureSpecification", name: "24-Hour Front Desk", value: true },
    ],
    checkinTime: "14:00",
    checkoutTime: "11:00",
    smokingAllowed: false,
  };
}

export function generateBreadcrumbJsonLd(
  items: { name: string; href: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}
