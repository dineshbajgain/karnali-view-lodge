import type { ENQUIRY_STATUSES } from "@/lib/constants";
import type { enquiries } from "@/server/db/schema";
import type { Locale } from "./common";

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export type Enquiry = typeof enquiries.$inferSelect;

export type NewEnquiry = typeof enquiries.$inferInsert;

export type EnquiryStatusCounts = Record<EnquiryStatus, number>;

export interface EnquiryInput {
  roomSlug: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  guestPhone: string;
  message?: string;
  locale: Locale;
}

/** Body the booking form posts; `website` is the honeypot field. */
export interface EnquiryRequest extends EnquiryInput {
  website?: string;
}

export type EnquiryOutcome = "sent" | "unavailable" | "invalid" | "rate-limited" | "offline";

export type StayDateField = "checkIn" | "checkOut";

export interface EnquiryReceipt {
  reference: string;
  nights: number;
  totalPrice: number;
  currency: string;
}

export interface EnquiryFilters {
  status?: EnquiryStatus;
  query?: string;
  limit?: number;
}

export interface EnquiryStatusUpdate {
  id: string;
  status: EnquiryStatus;
}

export interface BookingSummary {
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  guestName?: string;
  reference?: string;
}
