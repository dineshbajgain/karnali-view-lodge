import type { Metadata } from "next";
import {
  SITE_NAME,
  SITE_URL,
  LODGE_PHONE_RAW,
  LODGE_COORDINATES,
  LODGE_RATING,
  LODGE_REVIEW_COUNT,
  LODGE_FACEBOOK,
  LODGE_ADDRESS,
  GOOGLE_REVIEW_URL,
  CHECK_IN_TIME,
  CHECK_OUT_TIME,
} from "./constants";
import type { Locale } from "@/types";
import type { Room } from "@/types";
import type { BlogPost } from "@/../content/blog";

interface PageMetadataParams {
  title: string;
  description: string;
  locale: Locale;
  path?: string;
  images?: string[];
  noIndex?: boolean;
}

export function generatePageMetadata({
  title,
  description,
  locale,
  path = "",
  images,
  noIndex = false,
}: PageMetadataParams): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;
  const alternateLocale = locale === "en" ? "ne" : "en";
  const alternateUrl = `${SITE_URL}/${alternateLocale}${path}`;

  return {
    title,
    description,
    ...(noIndex && { robots: { index: false, follow: true } }),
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
      images: images ?? [
        {
          url: `${SITE_URL}/api/og`,
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images ?? [`${SITE_URL}/api/og`],
    },
  };
}

export function generateLodgingBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: SITE_NAME,
    description:
      "Best hotel in Chisapani, Kailali with scenic Karnali River views, comfortable AC rooms, free Wi-Fi, restaurant, and traditional Nepali hospitality. Near Bardiya National Park.",
    url: SITE_URL,
    telephone: LODGE_PHONE_RAW,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop&q=80",
    priceRange: "NPR 2000 - NPR 4500",
    currenciesAccepted: "NPR",
    paymentAccepted: "Cash",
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
    hasMap: GOOGLE_REVIEW_URL,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: LODGE_RATING,
      reviewCount: LODGE_REVIEW_COUNT,
      bestRating: 5,
      worstRating: 1,
    },
    starRating: {
      "@type": "Rating",
      ratingValue: 3,
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
      { "@type": "LocationFeatureSpecification", name: "Restaurant", value: true },
      { "@type": "LocationFeatureSpecification", name: "24-Hour Front Desk", value: true },
      { "@type": "LocationFeatureSpecification", name: "Room Service", value: true },
      { "@type": "LocationFeatureSpecification", name: "River View Rooms", value: true },
    ],
    sameAs: [LODGE_FACEBOOK],
    checkinTime: CHECK_IN_TIME,
    checkoutTime: CHECK_OUT_TIME,
    smokingAllowed: false,
    numberOfRooms: 4,
    petsAllowed: false,
  };
}

export function generateHotelRoomJsonLd(room: Room) {
  return {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: room.name.en,
    description: room.description.en,
    image: room.images[0],
    url: `${SITE_URL}/en/rooms/${room.slug}`,
    occupancy: {
      "@type": "QuantitativeValue",
      maxValue: room.maxOccupancy,
    },
    bed: {
      "@type": "BedDetails",
      typeOfBed: room.bedConfig.en,
    },
    offers: {
      "@type": "Offer",
      price: room.price,
      priceCurrency: "NPR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/en/rooms/${room.slug}`,
      seller: {
        "@type": "LodgingBusiness",
        name: SITE_NAME,
      },
    },
    amenityFeature: room.amenities
      .filter((id) => ["ac", "wifi", "balcony", "privateBathroom", "riverView"].includes(id))
      .map((id) => ({
        "@type": "LocationFeatureSpecification",
        name: id === "ac" ? "Air Conditioning" : id === "wifi" ? "Free Wi-Fi" : id === "balcony" ? "Private Balcony" : id === "privateBathroom" ? "Private Bathroom" : "River View",
        value: true,
      })),
  };
}

export function generateFAQJsonLd(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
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

export function generateArticleJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title.en,
    description: post.excerpt.en,
    image: post.image,
    url: `${SITE_URL}/en/blog/${post.slug}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/en/blog/${post.slug}`,
    },
    wordCount: post.content.en.split(/\s+/).length,
    inLanguage: ["en", "ne"],
  };
}
