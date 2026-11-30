import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { rooms } from "@/../content/rooms";

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ["en", "ne"];
  const staticPages = [
    "",
    "/about",
    "/rooms",
    "/gallery",
    "/facilities",
    "/contact",
    "/blog",
    "/privacy",
    "/terms",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of staticPages) {
      entries.push({
        url: `${SITE_URL}/${locale}${page}`,
        lastModified: new Date("2026-11-30"),
        changeFrequency: page === "" ? "weekly" : "monthly",
        priority: page === "" ? 1 : page === "/rooms" ? 0.9 : 0.7,
        alternates: {
          languages: {
            en: `${SITE_URL}/en${page}`,
            ne: `${SITE_URL}/ne${page}`,
          },
        },
      });
    }

    for (const room of rooms) {
      entries.push({
        url: `${SITE_URL}/${locale}/rooms/${room.slug}`,
        lastModified: new Date("2026-11-30"),
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: {
            en: `${SITE_URL}/en/rooms/${room.slug}`,
            ne: `${SITE_URL}/ne/rooms/${room.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
