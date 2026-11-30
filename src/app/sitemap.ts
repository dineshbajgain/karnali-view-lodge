import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { rooms } from "@/../content/rooms";
import { blogPosts } from "@/../content/blog";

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
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of staticPages) {
      entries.push({
        url: `${SITE_URL}/${locale}${page}`,
        lastModified: new Date("2026-11-30"),
        changeFrequency: page === "" ? "weekly" : page === "/blog" ? "weekly" : "monthly",
        priority:
          page === "" ? 1.0
          : page === "/rooms" ? 0.9
          : page === "/contact" ? 0.9
          : page === "/about" ? 0.8
          : page === "/gallery" ? 0.7
          : page === "/facilities" ? 0.7
          : 0.5,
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

    for (const post of blogPosts) {
      entries.push({
        url: `${SITE_URL}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.publishedAt),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            en: `${SITE_URL}/en/blog/${post.slug}`,
            ne: `${SITE_URL}/ne/blog/${post.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
