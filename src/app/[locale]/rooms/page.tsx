"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { RoomCard } from "@/components/rooms/RoomCard";
import { rooms } from "@/../content/rooms";
import { staggerContainer } from "@/lib/animations";
import type { RoomView } from "@/types";

type FilterOption = "all" | RoomView;

export default function RoomsPage() {
  const t = useTranslations("rooms");
  const [filter, setFilter] = useState<FilterOption>("all");

  const filtered = filter === "all" ? rooms : rooms.filter((r) => r.view === filter);

  const filters: { value: FilterOption; label: string }[] = [
    { value: "all", label: t("allRooms") },
    { value: "river", label: t("riverView") },
    { value: "town", label: t("townView") },
  ];

  return (
    <section className="bg-soft-cream pt-32 pb-20 md:pb-28">
      <Container>
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        {/* Filters */}
        <div className="mb-10 flex justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                filter === f.value
                  ? "bg-river-teal text-white"
                  : "bg-white text-charcoal hover:bg-warm-sand"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Room Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
