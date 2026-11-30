"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import { heroTextReveal, heroWordReveal } from "@/lib/animations";

export function Hero() {
  const t = useTranslations("hero");

  const words = t("title").split(" ");

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background Image with Ken Burns */}
      <div className="absolute inset-0">
        <div
          className="animate-ken-burns h-full w-full bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop&q=80')" }}
          role="img"
          aria-label="Karnali View Lodge with river and bridge panorama"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={heroTextReveal}
          className="mb-6"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-warm-sand sm:text-base">
            Chisapani, Kailali
          </p>

          <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {words.map((word, i) => (
              <motion.span
                key={i}
                variants={heroWordReveal}
                className="mr-[0.3em] inline-block"
                style={{ perspective: "600px" }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/rooms"
            className="rounded-lg border-2 border-white/40 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10 sm:text-base"
          >
            {t("exploreRooms")}
          </Link>
          <Link
            href="/rooms"
            className="rounded-lg bg-river-teal px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-river-teal-dark hover:shadow-lg sm:text-base"
          >
            {t("bookNow")}
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="h-10 w-[1px] animate-pulse bg-gradient-to-b from-transparent to-white/60" />
        </div>
      </motion.div>
    </section>
  );
}
