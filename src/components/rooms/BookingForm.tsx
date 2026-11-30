"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useEnquirySubmission } from "@/hooks/useEnquirySubmission";
import { useRoomAvailability } from "@/hooks/useRoomAvailability";
import {
  findLatestCheckOut,
  isCheckInUnavailable,
  isCheckOutUnavailable,
  resolveCheckOut,
  shouldOpenContactModal,
} from "@/lib/booking-helpers";
import { BOOKING_LIMITS, LODGE_TIME_ZONE } from "@/lib/constants";
import { formatPickerDate, nightsBetween, todayInTimeZone } from "@/lib/date-helpers";
import type { Locale, StayDateField } from "@/types";
import { BookingModal } from "./BookingModal";
import { DateField } from "./DateField";
import { EnquiryOutcomeMessage } from "./EnquiryOutcomeMessage";
import { GuestCounter } from "./GuestCounter";

interface BookingFormProps {
  roomSlug: string;
  roomName: string;
  maxOccupancy: number;
}

const inputClassName =
  "w-full rounded-lg border border-warm-sand px-4 py-3 text-sm text-charcoal outline-none transition-colors placeholder:text-muted-foreground hover:border-river-teal focus:border-river-teal";

export function BookingForm({ roomSlug, roomName, maxOccupancy }: BookingFormProps) {
  const t = useTranslations("rooms");
  const locale = useLocale() as Locale;

  const [today] = useState(() => todayInTimeZone(LODGE_TIME_ZONE));
  const [checkIn, setCheckIn] = useState<string>();
  const [checkOut, setCheckOut] = useState<string>();
  const [guests, setGuests] = useState(1);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [openField, setOpenField] = useState<StayDateField | null>(null);
  const [showModal, setShowModal] = useState(false);

  const { unavailableDates, refresh: refreshAvailability } = useRoomAvailability(roomSlug);
  const { submit, isSubmitting, outcome, reference } = useEnquirySubmission();

  const unavailable = useMemo(() => new Set(unavailableDates), [unavailableDates]);
  const latestCheckOut = checkIn ? findLatestCheckOut(checkIn, unavailableDates) : null;
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;

  const toggleField = (field: StayDateField) =>
    setOpenField((current) => (current === field ? null : field));

  const handleCheckInSelect = (date: string | undefined) => {
    setCheckIn(date);
    setOpenField(null);
    if (date) setCheckOut((current) => resolveCheckOut(date, current, unavailableDates));
  };

  const handleCheckOutSelect = (date: string | undefined) => {
    setCheckOut(date);
    setOpenField(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!checkIn || !checkOut) return;

    const honeypot = new FormData(event.currentTarget).get("website");
    const result = await submit({
      roomSlug,
      checkIn,
      checkOut,
      guests,
      guestName,
      guestPhone,
      locale,
      website: typeof honeypot === "string" ? honeypot : "",
    });
    if (result === "unavailable") refreshAvailability();
    if (shouldOpenContactModal(result)) setShowModal(true);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-warm-sand/50 bg-white p-6 shadow-sm"
      >
        <h3 className="mb-6 font-heading text-xl font-semibold text-charcoal">
          {t("selectDates")}
        </h3>

        <div className="space-y-5">
          <DateField
            label={t("checkIn")}
            placeholder={t("selectDates")}
            value={checkIn}
            isOpen={openField === "checkIn"}
            onToggle={() => toggleField("checkIn")}
            onSelect={handleCheckInSelect}
            isDateDisabled={(date) => isCheckInUnavailable(date, today, unavailable)}
          />

          <DateField
            label={t("checkOut")}
            placeholder={t("selectDates")}
            value={checkOut}
            isOpen={openField === "checkOut"}
            onToggle={() => toggleField("checkOut")}
            onSelect={handleCheckOutSelect}
            isDateDisabled={(date) =>
              isCheckOutUnavailable(date, checkIn, today, latestCheckOut)
            }
          />

          {unavailableDates.length > 0 && (
            <p className="text-xs text-muted-foreground">{t("unavailableHint")}</p>
          )}

          <GuestCounter
            label={t("guests")}
            value={guests}
            max={maxOccupancy}
            maxLabel={t("maxGuests", { count: maxOccupancy })}
            onChange={setGuests}
          />

          <div>
            <label
              htmlFor={`${roomSlug}-guest-name`}
              className="mb-2 block text-sm font-medium text-charcoal"
            >
              {t("guestName")}
            </label>
            <input
              id={`${roomSlug}-guest-name`}
              name="guestName"
              value={guestName}
              onChange={(event) => setGuestName(event.target.value)}
              required
              minLength={BOOKING_LIMITS.guestNameMinLength}
              maxLength={BOOKING_LIMITS.guestNameMaxLength}
              autoComplete="name"
              placeholder={t("guestNamePlaceholder")}
              className={inputClassName}
            />
          </div>

          <div>
            <label
              htmlFor={`${roomSlug}-guest-phone`}
              className="mb-2 block text-sm font-medium text-charcoal"
            >
              {t("guestPhone")}
            </label>
            <input
              id={`${roomSlug}-guest-phone`}
              name="guestPhone"
              type="tel"
              inputMode="tel"
              value={guestPhone}
              onChange={(event) => setGuestPhone(event.target.value)}
              required
              minLength={BOOKING_LIMITS.phoneMinDigits}
              maxLength={30}
              autoComplete="tel"
              placeholder={t("guestPhonePlaceholder")}
              className={inputClassName}
            />
          </div>

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {nights > 0 && (
            <div className="rounded-lg bg-soft-cream p-4 text-sm">
              <span className="text-muted-foreground">{t("nightsCount", { count: nights })}</span>
            </div>
          )}

          <EnquiryOutcomeMessage outcome={outcome} />

          <button
            type="submit"
            disabled={nights <= 0 || isSubmitting}
            className="w-full rounded-lg bg-river-teal px-6 py-3.5 text-base font-semibold text-white transition-all hover:bg-river-teal-dark hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
            data-analytics="book_now_click"
          >
            {isSubmitting ? t("sending") : t("continueBooking")}
          </button>
        </div>
      </form>

      <BookingModal
        open={showModal}
        onClose={() => setShowModal(false)}
        roomName={roomName}
        checkIn={formatPickerDate(checkIn)}
        checkOut={formatPickerDate(checkOut)}
        guests={guests}
        nights={nights}
        guestName={guestName}
        reference={reference}
      />
    </>
  );
}
