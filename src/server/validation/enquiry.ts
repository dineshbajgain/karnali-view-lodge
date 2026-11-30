import { z } from "zod";
import { isValidPhone, normalizePhone } from "@/lib/booking-helpers";
import { BOOKING_LIMITS, LOCALES } from "@/lib/constants";
import type { EnquiryInput } from "@/types";

export const enquiryInputSchema: z.ZodType<EnquiryInput> = z.object({
  roomSlug: z.string().trim().min(1).max(64),
  checkIn: z.iso.date(),
  checkOut: z.iso.date(),
  guests: z.number().int().min(1).max(20),
  guestName: z
    .string()
    .trim()
    .min(BOOKING_LIMITS.guestNameMinLength, "Please enter your name.")
    .max(BOOKING_LIMITS.guestNameMaxLength),
  guestPhone: z
    .string()
    .max(30)
    .transform(normalizePhone)
    .refine(isValidPhone, "Please enter a valid phone number."),
  message: z
    .string()
    .trim()
    .max(BOOKING_LIMITS.messageMaxLength)
    .optional()
    .transform((value) => value || undefined),
  locale: z.enum(LOCALES).default("en"),
  // Honeypot: hidden from people, so only bots fill it in.
  website: z.string().max(0).optional(),
});
