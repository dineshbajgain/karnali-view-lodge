"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Phone } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { LODGE_PHONE_RAW } from "@/lib/constants";

export function BookingCTA() {
  const t = useTranslations("cta");

  return (
    <section className="bg-charcoal py-20 md:py-28">
      <AnimatedSection className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
          {t("subtitle")}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/rooms"
            className="rounded-lg bg-river-teal px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-river-teal-dark hover:shadow-lg sm:text-base"
          >
            {t("bookNow")}
          </Link>
          <a
            href={`tel:${LODGE_PHONE_RAW}`}
            className="flex items-center gap-2 rounded-lg border-2 border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10 sm:text-base"
          >
            <Phone className="h-4 w-4" />
            {t("callNow")}
          </a>
        </div>
      </AnimatedSection>
    </section>
  );
}
