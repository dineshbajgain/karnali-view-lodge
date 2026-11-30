"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { LightboxModal } from "./LightboxModal";
import { galleryImages } from "@/../content/gallery";
import type { GalleryCategory } from "@/../content/gallery";
import type { Locale } from "@/types";

type FilterOption = "all" | GalleryCategory;

export function GalleryGrid() {
  const t = useTranslations("gallery");
  const locale = useLocale() as Locale;
  const [filter, setFilter] = useState<FilterOption>("all");
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const filtered =
    filter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  const filters: { value: FilterOption; label: string }[] = [
    { value: "all", label: t("categories.all") },
    { value: "exterior", label: t("categories.exterior") },
    { value: "rooms", label: t("categories.rooms") },
    { value: "dining", label: t("categories.dining") },
    { value: "views", label: t("categories.views") },
    { value: "surroundings", label: t("categories.surroundings") },
  ];

  const lightboxImages = filtered.map((img) => ({
    src: img.src,
    alt: img.alt[locale],
  }));

  return (
    <>
      {/* Filters */}
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              filter === f.value
                ? "bg-river-teal text-white"
                : "bg-white text-charcoal hover:bg-warm-sand"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="columns-1 gap-4 sm:columns-2 lg:columns-3"
      >
        {filtered.map((img, i) => (
          <motion.div
            key={img.src}
            variants={fadeInUp}
            className="mb-4 break-inside-avoid"
          >
            <button
              onClick={() => setLightboxIndex(i)}
              className="group relative block w-full overflow-hidden rounded-xl"
              aria-label={`View ${img.alt[locale]}`}
            >
              <Image
                src={img.src}
                alt={img.alt[locale]}
                width={img.width}
                height={img.height}
                className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/20" />
            </button>
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox */}
      <LightboxModal
        images={lightboxImages}
        currentIndex={lightboxIndex}
        open={lightboxIndex >= 0}
        onClose={() => setLightboxIndex(-1)}
        onNext={() =>
          setLightboxIndex((prev) => (prev + 1) % filtered.length)
        }
        onPrev={() =>
          setLightboxIndex(
            (prev) => (prev - 1 + filtered.length) % filtered.length
          )
        }
      />
    </>
  );
}
