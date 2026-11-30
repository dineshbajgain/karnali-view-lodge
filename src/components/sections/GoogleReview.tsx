"use client";

import { useTranslations } from "next-intl";
import { Star, ExternalLink, QrCode, Smartphone } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { Container } from "@/components/shared/Container";
import {
  LODGE_RATING,
  LODGE_REVIEW_COUNT,
  GOOGLE_REVIEW_URL,
} from "@/lib/constants";

const QR_API_URL = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(GOOGLE_REVIEW_URL)}&bgcolor=FFFFFF&color=1C1C1E&margin=1&format=svg`;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.min(1, Math.max(0, rating - i));
        return (
          <div key={i} className="relative h-7 w-7 sm:h-8 sm:w-8">
            <Star className="absolute inset-0 h-full w-full text-warm-sand" />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <Star className="h-full w-full fill-amber-400 text-amber-400" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function GoogleReview() {
  const t = useTranslations("googleReview");

  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <AnimatedSection stagger>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-soft-cream to-warm-sand/40 shadow-sm">
            <div className="grid items-center gap-0 md:grid-cols-5">
              {/* Left — Review info */}
              <div className="p-8 sm:p-10 md:col-span-3 md:p-12">
                <AnimatedItem>
                  <div className="mb-2 flex items-center gap-2.5">
                    {/* Google "G" icon */}
                    <svg
                      viewBox="0 0 24 24"
                      className="h-7 w-7"
                      aria-hidden="true"
                    >
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62Z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
                        fill="#EA4335"
                      />
                    </svg>
                    <span className="text-sm font-semibold text-charcoal/60">
                      Google Reviews
                    </span>
                  </div>
                </AnimatedItem>

                <AnimatedItem>
                  <div className="mt-4 flex items-end gap-3">
                    <span className="font-heading text-5xl font-bold tracking-tight text-charcoal sm:text-6xl">
                      {LODGE_RATING}
                    </span>
                    <div className="mb-1.5">
                      <StarRating rating={LODGE_RATING} />
                      <p className="mt-1 text-sm text-muted-foreground">
                        {t("basedOn", { count: LODGE_REVIEW_COUNT })}
                      </p>
                    </div>
                  </div>
                </AnimatedItem>

                <AnimatedItem>
                  <h2 className="mt-6 font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
                    {t("title")}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {t("description")}
                  </p>
                </AnimatedItem>

                <AnimatedItem>
                  <a
                    href={GOOGLE_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-river-teal px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-river-teal-dark hover:shadow-lg"
                    data-analytics="google_review_click"
                  >
                    <Star className="h-4 w-4" />
                    {t("leaveReview")}
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </AnimatedItem>
              </div>

              {/* Right — QR code */}
              <div className="flex flex-col items-center justify-center border-t border-warm-sand/50 p-8 sm:p-10 md:col-span-2 md:border-t-0 md:border-l">
                <AnimatedItem>
                  <motion.div
                    className="relative rounded-2xl bg-white p-4 shadow-md"
                    whileHover={{ scale: 1.03, rotate: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={QR_API_URL}
                      alt="QR code to leave a Google review for Karnali View Lodge"
                      width={200}
                      height={200}
                      loading="lazy"
                      className="h-[180px] w-[180px] sm:h-[200px] sm:w-[200px]"
                    />

                    {/* Corner accent */}
                    <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-river-teal shadow-md">
                      <QrCode className="h-4 w-4 text-white" />
                    </div>
                  </motion.div>
                </AnimatedItem>

                <AnimatedItem>
                  <div className="mt-5 flex items-center gap-2 text-sm font-medium text-charcoal">
                    <Smartphone className="h-4 w-4 text-river-teal" />
                    {t("scanToReview")}
                  </div>
                  <p className="mt-1 max-w-[200px] text-center text-xs text-muted-foreground">
                    {t("scanHint")}
                  </p>
                </AnimatedItem>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
