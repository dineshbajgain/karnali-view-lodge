"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { Container } from "@/components/shared/Container";

export function Introduction() {
  const t = useTranslations("intro");

  return (
    <section className="bg-soft-cream py-20 md:py-28">
      <Container>
        <AnimatedSection stagger>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Text */}
            <AnimatedItem>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-river-teal">
                {t("tagline")}
              </p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
                {t("title")}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                {t("description")}
              </p>
            </AnimatedItem>

            {/* Image */}
            <AnimatedItem>
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop&q=80"
                  alt="Karnali View Lodge exterior with Karnali River"
                  width={800}
                  height={600}
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </AnimatedItem>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
