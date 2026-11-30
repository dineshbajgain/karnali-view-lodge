"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { CalendarDays, Users, Minus, Plus } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { BookingModal } from "./BookingModal";
import { cn } from "@/lib/utils";

interface BookingFormProps {
  roomName: string;
  maxOccupancy: number;
}

export function BookingForm({ roomName, maxOccupancy }: BookingFormProps) {
  const t = useTranslations("rooms");

  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [guests, setGuests] = useState(1);
  const [showCheckInCal, setShowCheckInCal] = useState(false);
  const [showCheckOutCal, setShowCheckOutCal] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [today] = useState(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  });

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff = checkOut.getTime() - checkIn.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, [checkIn, checkOut]);

  const formatDate = (date: Date | undefined) => {
    if (!date) return t("selectDates");
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleContinue = () => {
    if (checkIn && checkOut && nights > 0) {
      setShowModal(true);
    }
  };

  return (
    <div className="rounded-2xl border border-warm-sand/50 bg-white p-6 shadow-sm">
      <h3 className="mb-6 font-heading text-xl font-semibold text-charcoal">
        {t("selectDates")}
      </h3>

      <div className="space-y-5">
        {/* Check-in */}
        <div>
          <label className="mb-2 block text-sm font-medium text-charcoal">
            {t("checkIn")}
          </label>
          <button
            onClick={() => {
              setShowCheckInCal(!showCheckInCal);
              setShowCheckOutCal(false);
            }}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
              checkIn ? "border-river-teal text-charcoal" : "border-warm-sand text-muted-foreground",
              "hover:border-river-teal"
            )}
          >
            <CalendarDays className="h-4 w-4 text-river-teal" />
            {formatDate(checkIn)}
          </button>
          {showCheckInCal && (
            <div className="mt-2">
              <Calendar
                mode="single"
                selected={checkIn}
                onSelect={(date) => {
                  setCheckIn(date ?? undefined);
                  setShowCheckInCal(false);
                  if (date && (!checkOut || checkOut <= date)) {
                    const nextDay = new Date(date);
                    nextDay.setDate(nextDay.getDate() + 1);
                    setCheckOut(nextDay);
                  }
                }}
                disabled={{ before: today }}
                className="rounded-lg border border-warm-sand/50"
              />
            </div>
          )}
        </div>

        {/* Check-out */}
        <div>
          <label className="mb-2 block text-sm font-medium text-charcoal">
            {t("checkOut")}
          </label>
          <button
            onClick={() => {
              setShowCheckOutCal(!showCheckOutCal);
              setShowCheckInCal(false);
            }}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
              checkOut ? "border-river-teal text-charcoal" : "border-warm-sand text-muted-foreground",
              "hover:border-river-teal"
            )}
          >
            <CalendarDays className="h-4 w-4 text-river-teal" />
            {formatDate(checkOut)}
          </button>
          {showCheckOutCal && (
            <div className="mt-2">
              <Calendar
                mode="single"
                selected={checkOut}
                onSelect={(date) => {
                  setCheckOut(date ?? undefined);
                  setShowCheckOutCal(false);
                }}
                disabled={{
                  before: checkIn
                    ? new Date(checkIn.getTime() + 86400000)
                    : today,
                }}
                className="rounded-lg border border-warm-sand/50"
              />
            </div>
          )}
        </div>

        {/* Guests */}
        <div>
          <label className="mb-2 block text-sm font-medium text-charcoal">
            {t("guests")}
          </label>
          <div className="flex items-center gap-4 rounded-lg border border-warm-sand px-4 py-3">
            <Users className="h-4 w-4 text-river-teal" />
            <button
              onClick={() => setGuests(Math.max(1, guests - 1))}
              className="rounded-full p-1 transition-colors hover:bg-soft-cream disabled:opacity-30"
              disabled={guests <= 1}
              aria-label="Decrease guests"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-[2ch] text-center font-semibold text-charcoal">
              {guests}
            </span>
            <button
              onClick={() => setGuests(Math.min(maxOccupancy, guests + 1))}
              className="rounded-full p-1 transition-colors hover:bg-soft-cream disabled:opacity-30"
              disabled={guests >= maxOccupancy}
              aria-label="Increase guests"
            >
              <Plus className="h-4 w-4" />
            </button>
            <span className="ml-auto text-xs text-muted-foreground">
              {t("maxGuests", { count: maxOccupancy })}
            </span>
          </div>
        </div>

        {/* Summary */}
        {nights > 0 && (
          <div className="rounded-lg bg-soft-cream p-4 text-sm">
            <span className="text-muted-foreground">{nights} night{nights > 1 ? "s" : ""}</span>
          </div>
        )}

        {/* CTA */}
        <button
          onClick={handleContinue}
          disabled={!checkIn || !checkOut || nights <= 0}
          className="w-full rounded-lg bg-river-teal px-6 py-3.5 text-base font-semibold text-white transition-all hover:bg-river-teal-dark hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
          data-analytics="book_now_click"
        >
          {t("continueBooking")}
        </button>
      </div>

      <BookingModal
        open={showModal}
        onClose={() => setShowModal(false)}
        roomName={roomName}
        checkIn={checkIn ? formatDate(checkIn) : ""}
        checkOut={checkOut ? formatDate(checkOut) : ""}
        guests={guests}
        nights={nights}
      />
    </div>
  );
}
