"use client";

import { useLocale, useTranslations } from "next-intl";
import { icons } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { facilities } from "@/../content/facilities";
import type { Locale } from "@/types";

function getIcon(iconName: string): LucideIcon {
  const iconMap = icons as Record<string, LucideIcon>;
  return iconMap[iconName] ?? iconMap["Circle"];
}

export function FacilitiesSection() {
  const t = useTranslations("facilities");
  const locale = useLocale() as Locale;

  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <AnimatedSection stagger>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4">
            {facilities.map((facility) => {
              const Icon = getIcon(facility.icon);
              return (
                <AnimatedItem key={facility.id}>
                  <div className="min-w-[220px] flex-shrink-0 rounded-xl border border-warm-sand/50 bg-soft-cream p-6 transition-all hover:border-river-teal/20 hover:shadow-sm sm:min-w-0">
                    <Icon className="mb-4 h-8 w-8 text-river-teal" />
                    <h3 className="font-semibold text-charcoal">
                      {facility.name[locale]}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {facility.description[locale]}
                    </p>
                  </div>
                </AnimatedItem>
              );
            })}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
