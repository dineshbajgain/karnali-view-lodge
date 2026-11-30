"use client";

import { useTranslations } from "next-intl";
import { Mountain, MapPin, Heart, UtensilsCrossed, Snowflake, BadgeDollarSign } from "lucide-react";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const reasons = [
  { key: "views", icon: Mountain },
  { key: "location", icon: MapPin },
  { key: "hospitality", icon: Heart },
  { key: "cuisine", icon: UtensilsCrossed },
  { key: "comfort", icon: Snowflake },
  { key: "value", icon: BadgeDollarSign },
] as const;

export function WhyChooseUs() {
  const t = useTranslations("whyUs");

  return (
    <section className="bg-soft-cream py-20 md:py-28">
      <Container>
        <SectionHeading title={t("title")} />

        <AnimatedSection stagger>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ key, icon: Icon }) => (
              <AnimatedItem key={key}>
                <div className="group rounded-2xl border border-warm-sand/50 bg-white p-8 transition-all hover:border-river-teal/20 hover:shadow-md">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-river-teal/10 text-river-teal transition-colors group-hover:bg-river-teal group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-charcoal">
                    {t(`${key}.title`)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {t(`${key}.description`)}
                  </p>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
