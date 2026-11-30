"use client";

import { useTranslations } from "next-intl";
import { Phone, MessageCircle, X, CalendarDays, Users, Moon, BedDouble } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { scaleIn } from "@/lib/animations";
import { buildWhatsAppBookingMessage, buildWhatsAppUrl } from "@/lib/booking-helpers";
import { LODGE_PHONE, LODGE_PHONE_RAW, LODGE_WHATSAPP } from "@/lib/constants";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  guestName?: string;
  reference?: string;
}

export function BookingModal({
  open,
  onClose,
  roomName,
  checkIn,
  checkOut,
  guests,
  nights,
  guestName,
  reference,
}: BookingModalProps) {
  const t = useTranslations("booking");

  const whatsappUrl = buildWhatsAppUrl(
    LODGE_WHATSAPP,
    buildWhatsAppBookingMessage({
      roomName,
      checkIn,
      checkOut,
      guests,
      nights,
      guestName,
      reference,
    })
  );

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-md border-warm-sand/50 bg-white p-0 sm:rounded-2xl">
        <AnimatePresence>
          {open && (
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Header */}
              <div className="relative bg-gradient-to-br from-river-teal to-river-teal-dark p-6 text-white sm:rounded-t-2xl">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 rounded-full p-1.5 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                  aria-label={t("close")}
                >
                  <X className="h-5 w-5" />
                </button>
                <DialogTitle className="font-heading text-2xl font-semibold">
                  {t("title")}
                </DialogTitle>
                <DialogDescription className="mt-2 text-sm text-white/80">
                  {reference ? t("referenceHint") : t("message")}
                </DialogDescription>
              </div>

              {/* Booking Details */}
              <div className="p-6">
                {reference && (
                  <div className="mb-4 rounded-xl border-2 border-dashed border-river-teal/40 bg-river-teal/5 p-4 text-center">
                    <p className="text-xs text-muted-foreground">{t("reference")}</p>
                    <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-river-teal">
                      {reference}
                    </p>
                  </div>
                )}
                <div className="space-y-3 rounded-xl bg-soft-cream p-4">
                  <div className="flex items-center gap-3 text-sm">
                    <BedDouble className="h-4 w-4 text-river-teal" />
                    <span className="text-muted-foreground">{t("selectedRoom")}:</span>
                    <span className="font-semibold text-charcoal">{roomName}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CalendarDays className="h-4 w-4 text-river-teal" />
                    <span className="text-muted-foreground">{t("checkIn")}:</span>
                    <span className="font-semibold text-charcoal">{checkIn}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CalendarDays className="h-4 w-4 text-river-teal" />
                    <span className="text-muted-foreground">{t("checkOut")}:</span>
                    <span className="font-semibold text-charcoal">{checkOut}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Users className="h-4 w-4 text-river-teal" />
                    <span className="text-muted-foreground">{t("guests")}:</span>
                    <span className="font-semibold text-charcoal">{guests}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Moon className="h-4 w-4 text-river-teal" />
                    <span className="text-muted-foreground">{t("nights")}:</span>
                    <span className="font-semibold text-charcoal">{nights}</span>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-warm-sand/50 p-4 text-center">
                  <p className="text-xs text-muted-foreground">{t("contactNumber")}</p>
                  <p className="mt-1 text-lg font-bold text-charcoal">{LODGE_PHONE}</p>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-3">
                  <a
                    href={`tel:${LODGE_PHONE_RAW}`}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-river-teal px-6 py-3.5 text-base font-semibold text-white transition-all hover:bg-river-teal-dark hover:shadow-md"
                    data-analytics="call_now_click"
                  >
                    <Phone className="h-5 w-5" />
                    {t("callNow")}
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-base font-semibold text-white transition-all hover:bg-[#20BD5C] hover:shadow-md"
                    data-analytics="whatsapp_click"
                  >
                    <MessageCircle className="h-5 w-5" />
                    {t("whatsapp")}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
