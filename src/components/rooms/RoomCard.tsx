"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Users } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import { amenityLabels } from "@/../content/rooms";
import type { Room, Locale } from "@/types";

interface RoomCardProps {
  room: Room;
}

export function RoomCard({ room }: RoomCardProps) {
  const t = useTranslations("rooms");
  const locale = useLocale() as Locale;

  return (
    <motion.div
      variants={fadeInUp}
      className="group overflow-hidden rounded-2xl border border-warm-sand/50 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={room.images[0]}
          alt={room.name[locale]}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold text-charcoal backdrop-blur-sm">
          NPR {room.price.toLocaleString()}{" "}
          <span className="text-xs font-normal text-muted-foreground">
            / {t("perNight")}
          </span>
        </div>
        {room.view === "river" && (
          <div className="absolute top-4 left-4 rounded-full bg-river-teal/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {t("riverView")}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="font-heading text-xl font-semibold text-charcoal">
          {room.name[locale]}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {room.shortDescription[locale]}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {room.amenities.slice(0, 4).map((amenityId) => {
            const amenity = amenityLabels[amenityId];
            if (!amenity) return null;
            return (
              <span
                key={amenityId}
                className="rounded-full bg-soft-cream px-2.5 py-1 text-xs font-medium text-charcoal"
              >
                {amenity[locale]}
              </span>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {t("maxGuests", { count: room.maxOccupancy })}
          </span>
          <span>{room.bedConfig[locale]}</span>
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            href={`/rooms/${room.slug}`}
            className="flex-1 rounded-lg border border-river-teal px-4 py-2.5 text-center text-sm font-semibold text-river-teal transition-colors hover:bg-river-teal/5"
          >
            {t("viewDetails")}
          </Link>
          <Link
            href={`/rooms/${room.slug}`}
            className="flex-1 rounded-lg bg-river-teal px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-river-teal-dark"
          >
            {t("bookNow")}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
