"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, Users, Maximize, BedDouble } from "lucide-react";
import { icons } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BookingForm } from "./BookingForm";
import { amenityLabels } from "@/../content/rooms";
import type { Room, Locale } from "@/types";

function getIcon(iconName: string): LucideIcon {
  const iconMap = icons as Record<string, LucideIcon>;
  return iconMap[iconName] ?? iconMap["Circle"];
}

interface RoomDetailProps {
  room: Room;
}

export function RoomDetail({ room }: RoomDetailProps) {
  const t = useTranslations("rooms");
  const locale = useLocale() as Locale;
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () =>
    setCurrentImage((prev) => (prev + 1) % room.images.length);
  const prevImage = () =>
    setCurrentImage(
      (prev) => (prev - 1 + room.images.length) % room.images.length
    );

  return (
    <div className="grid gap-10 lg:grid-cols-3">
      {/* Left: Images & Details */}
      <div className="lg:col-span-2">
        {/* Image Carousel */}
        <div className="relative overflow-hidden rounded-2xl">
          <div className="relative aspect-[16/10]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src={room.images[currentImage]}
                  alt={`${room.name[locale]} - Image ${currentImage + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {room.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute top-1/2 left-4 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5 text-charcoal" />
              </button>
              <button
                onClick={nextImage}
                className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5 text-charcoal" />
              </button>
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                {room.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === currentImage
                        ? "w-6 bg-white"
                        : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Room Info */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4" />
              {t("maxGuests", { count: room.maxOccupancy })}
            </span>
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4" />
              {room.bedConfig[locale]}
            </span>
            {room.roomSize && (
              <span className="flex items-center gap-1.5">
                <Maximize className="h-4 w-4" />
                {room.roomSize}
              </span>
            )}
          </div>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {room.description[locale]}
          </p>

          {/* Amenities */}
          <div className="mt-8">
            <h3 className="mb-4 font-heading text-xl font-semibold text-charcoal">
              {t("amenities")}
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {room.amenities.map((amenityId) => {
                const amenity = amenityLabels[amenityId];
                if (!amenity) return null;
                const Icon = getIcon(amenity.icon);
                return (
                  <div
                    key={amenityId}
                    className="flex items-center gap-3 rounded-lg bg-soft-cream p-3"
                  >
                    <Icon className="h-5 w-5 text-river-teal" />
                    <span className="text-sm font-medium text-charcoal">
                      {amenity[locale]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Booking Form (sticky) */}
      <div className="lg:col-span-1">
        <div className="sticky top-24">
          <div className="mb-4 text-center">
            <span className="text-3xl font-bold text-charcoal">
              NPR {room.price.toLocaleString()}
            </span>
            <span className="text-muted-foreground"> / {t("perNight")}</span>
          </div>
          <BookingForm
            roomName={room.name[locale]}
            maxOccupancy={room.maxOccupancy}
          />
        </div>
      </div>
    </div>
  );
}
