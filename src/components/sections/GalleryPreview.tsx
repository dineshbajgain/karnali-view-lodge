"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ArrowRight } from "lucide-react";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { galleryImages } from "@/../content/gallery";
import type { Locale } from "@/types";

export function GalleryPreview() {
  const t = useTranslations("gallery");
  const locale = useLocale() as Locale;

  const previewImages = galleryImages.slice(0, 6);

  return (
    <section className="bg-soft-cream py-20 md:py-28">
      <Container>
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <AnimatedSection stagger>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {previewImages.map((img, i) => (
              <AnimatedItem key={img.src}>
                <div
                  className={`group relative overflow-hidden rounded-xl ${
                    i === 0 ? "sm:col-span-2 sm:row-span-2" : ""
                  }`}
                >
                  <div className={`relative ${i === 0 ? "aspect-[4/3]" : "aspect-[3/2]"}`}>
                    <Image
                      src={img.src}
                      alt={img.alt[locale]}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes={
                        i === 0
                          ? "(max-width: 640px) 100vw, 66vw"
                          : "(max-width: 640px) 100vw, 33vw"
                      }
                    />
                    <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/20" />
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-lg border border-river-teal px-6 py-3 text-sm font-semibold text-river-teal transition-all hover:bg-river-teal hover:text-white"
            >
              {t("viewAll")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
