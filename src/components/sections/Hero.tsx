"use client";

import { useTranslations } from "next-intl";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "@/i18n/routing";
import { useRef } from "react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop&q=80";

const PARTICLES = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 4,
  duration: 6 + Math.random() * 6,
  size: 2 + Math.random() * 3,
}));

export function Hero() {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const words = t("title").split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Parallax Background with Ken Burns */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div
          className="animate-ken-burns h-[120%] w-full bg-cover bg-center"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
          role="img"
          aria-label="Karnali View Lodge with river and bridge panorama"
        />
      </motion.div>

      {/* Multi-layer gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/25 to-charcoal/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/30 via-transparent to-charcoal/30" />

      {/* Cinematic reveal overlay */}
      <motion.div
        className="absolute inset-0 z-20 bg-charcoal"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: "none" }}
      />

      {/* Floating ambient particles */}
      <div className="absolute inset-0 z-10 overflow-hidden" aria-hidden>
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-warm-sand/30"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              bottom: "-5%",
            }}
            animate={{
              y: [0, -1200],
              opacity: [0, 0.7, 0.7, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay + 1.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Diagonal light sweep */}
      <motion.div
        className="absolute inset-0 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.15, 0] }}
        transition={{ delay: 2.2, duration: 1.5, ease: "easeInOut" }}
        style={{ pointerEvents: "none" }}
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "linear-gradient(105deg, transparent 40%, rgba(232,220,200,0.4) 48%, rgba(232,220,200,0.6) 50%, rgba(232,220,200,0.4) 52%, transparent 60%)",
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Location badge */}
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: 1.0,
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-warm-sand/30 bg-white/5 px-5 py-2 backdrop-blur-md"
        >
          <motion.span
            className="inline-block h-1.5 w-1.5 rounded-full bg-river-teal"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.6, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-warm-sand sm:text-sm">
            Chisapani, Kailali
          </span>
        </motion.div>

        {/* Animated gold divider */}
        <motion.div
          className="mx-auto mb-8 flex items-center justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          <motion.div
            className="h-px bg-gradient-to-r from-transparent to-warm-sand/60"
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            transition={{
              delay: 1.4,
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
          <motion.div
            className="h-1 w-1 rotate-45 bg-warm-sand/80"
            initial={{ scale: 0, rotate: 0 }}
            animate={{ scale: 1, rotate: 45 }}
            transition={{ delay: 1.6, duration: 0.4, type: "spring" }}
          />
          <motion.div
            className="h-px bg-gradient-to-l from-transparent to-warm-sand/60"
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            transition={{
              delay: 1.4,
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </motion.div>

        {/* Title with staggered word reveal + blur */}
        <motion.h1
          className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1, delayChildren: 1.5 },
            },
          }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="mr-[0.3em] inline-block"
              style={{ perspective: "800px" }}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 50,
                  rotateX: -40,
                  filter: "blur(10px)",
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  filter: "blur(0px)",
                  transition: {
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle with clip-path wipe */}
        <motion.div className="mx-auto mt-6 mb-10 max-w-2xl overflow-hidden">
          <motion.p
            className="text-base leading-relaxed text-white/80 sm:text-lg"
            initial={{ opacity: 0, y: 30, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            transition={{
              delay: 2.4,
              duration: 1.0,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {t("subtitle")}
          </motion.p>
        </motion.div>

        {/* CTA Buttons with spring entrance */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 2.8,
              duration: 0.7,
              type: "spring",
              stiffness: 100,
            }}
          >
            <Link
              href="/rooms"
              className="group relative inline-flex items-center overflow-hidden rounded-lg border-2 border-white/40 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white sm:text-base"
            >
              <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative">{t("exploreRooms")}</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 3.0,
              duration: 0.7,
              type: "spring",
              stiffness: 100,
            }}
          >
            <Link
              href="/rooms"
              className="group relative inline-flex items-center overflow-hidden rounded-lg bg-river-teal px-8 py-3.5 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-river-teal/30 sm:text-base"
            >
              <span className="absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative">{t("bookNow")}</span>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Animated scroll indicator — mouse icon */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <div className="relative h-9 w-5 rounded-full border-2 border-white/40">
            <motion.div
              className="absolute left-1/2 top-2 h-1.5 w-1 -translate-x-1/2 rounded-full bg-white/80"
              animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
          <motion.span
            className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Scroll
          </motion.span>
        </div>
      </motion.div>

      {/* Bottom gradient fade to page content */}
      <div className="absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-soft-cream to-transparent" />
    </section>
  );
}
