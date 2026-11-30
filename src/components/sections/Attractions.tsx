"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { MapPin } from "lucide-react";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { attractions } from "@/../content/attractions";
import type { Locale } from "@/types";

export function Attractions() {
  const t = useTranslations("attractions");
  const locale = useLocale() as Locale;

  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <AnimatedSection stagger>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {attractions.map((attraction) => (
              <AnimatedItem key={attraction.id}>
                <div className="group overflow-hidden rounded-2xl border border-warm-sand/50 bg-white transition-shadow hover:shadow-md">
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Image
                      src={attraction.image}
                      alt={attraction.name[locale]}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg font-semibold text-charcoal">
                      {attraction.name[locale]}
                    </h3>
                    {attraction.distance && (
                      <div className="mt-1 flex items-center gap-1 text-xs text-river-teal">
                        <MapPin className="h-3 w-3" />
                        {attraction.distance}
                      </div>
                    )}
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                      {attraction.description[locale]}
                    </p>
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
