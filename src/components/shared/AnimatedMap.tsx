"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.572180934414!2d81.28048319999999!3d28.642581600000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a26ffe84ec6b37%3A0x569310af148c51e5!2sKarnali%20View%20Lodge%2C%20Chisapani!5e0!3m2!1sen!2snp!4v1796047820796!5m2!1sen!2snp";

interface AnimatedMapProps {
  className?: string;
  height?: number;
}

export function AnimatedMap({ className, height = 450 }: AnimatedMapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [loaded, setLoaded] = useState(false);

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="relative overflow-hidden rounded-2xl border border-warm-sand/50 shadow-lg"
        initial={{ opacity: 0, scale: 1.15 }}
        animate={
          isInView
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 1.15 }
        }
        transition={{
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* Animated overlay that simulates the fly-in arrival */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-river-teal/30 via-transparent to-deep-forest/40"
          initial={{ opacity: 1 }}
          animate={isInView && loaded ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 2, delay: 0.6, ease: "easeOut" }}
        />

        {/* Animated pin drop */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          initial={{ opacity: 1 }}
          animate={isInView && loaded ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.8 }}
        >
          <motion.div
            initial={{ y: -120, opacity: 0, scale: 0.5 }}
            animate={
              isInView
                ? { y: 0, opacity: 1, scale: 1 }
                : { y: -120, opacity: 0, scale: 0.5 }
            }
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: [0.34, 1.56, 0.64, 1],
            }}
          >
            <div className="flex flex-col items-center">
              <div className="rounded-lg bg-white px-4 py-2 shadow-xl">
                <p className="text-sm font-bold text-river-teal">
                  Karnali View Lodge
                </p>
                <p className="text-xs text-muted-foreground">
                  Chisapani, Kailali
                </p>
              </div>
              <div className="h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-white" />
              {/* Pulse ring */}
              <motion.div
                className="mt-1 h-3 w-3 rounded-full bg-river-teal"
                animate={{ scale: [1, 1.8, 1], opacity: [1, 0.3, 1] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Scan line animation */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-river-teal/60 to-transparent"
          initial={{ top: 0, opacity: 0 }}
          animate={
            isInView
              ? { top: ["0%", "100%"], opacity: [0, 1, 1, 0] }
              : { top: 0, opacity: 0 }
          }
          transition={{ duration: 1.6, delay: 0.3, ease: "easeInOut" }}
        />

        {/* Google Maps iframe */}
        <iframe
          title="Karnali View Lodge Location - Google Maps"
          src={isInView ? GOOGLE_MAPS_EMBED : undefined}
          width="100%"
          height={height}
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setLoaded(true)}
          className="block"
        />
      </motion.div>
    </div>
  );
}
