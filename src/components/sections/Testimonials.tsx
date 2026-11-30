"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { testimonials } from "@/../content/testimonials";
import { LODGE_RATING, LODGE_REVIEW_COUNT } from "@/lib/constants";
import type { Locale } from "@/types";

export function Testimonials() {
  const t = useTranslations("testimonials");
  const locale = useLocale() as Locale;
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const testimonial = testimonials[current];

  return (
    <section className="bg-deep-forest py-20 text-white md:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading
            title={t("title")}
            subtitle={t("subtitle", {
              rating: LODGE_RATING,
              count: LODGE_REVIEW_COUNT,
            })}
            light
          />

          <div className="relative mx-auto max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                {/* Stars */}
                <div className="mb-6 flex items-center justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < testimonial.rating
                          ? "fill-terracotta text-terracotta"
                          : "text-white/30"
                      }`}
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-lg leading-relaxed text-white/90 md:text-xl">
                  &ldquo;{testimonial.text[locale]}&rdquo;
                </blockquote>

                {/* Attribution */}
                <div className="mt-6">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-white/50">{t("source")}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                onClick={prev}
                className="rounded-full border border-white/20 p-2 transition-colors hover:bg-white/10"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === current
                        ? "w-6 bg-river-teal"
                        : "w-2 bg-white/30 hover:bg-white/50"
                    }`}
                    aria-label={`Go to review ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="rounded-full border border-white/20 p-2 transition-colors hover:bg-white/10"
                aria-label="Next review"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
