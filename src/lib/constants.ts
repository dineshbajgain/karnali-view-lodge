import type { ActionState, ClientErrorCode, EnquiryOutcome } from "@/types";

export const SITE_NAME = "Karnali View Lodge";
export const SITE_NAME_NE = "कर्णाली व्यू लज";
export const SITE_TAGLINE = "Where peace and beauty come together to thrive.";
export const SITE_TAGLINE_NE = "जहाँ शान्ति र सुन्दरता सँगै फस्टाउँछ।";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://karnaliviewlodge.com";

export const LODGE_PHONE = "+977-986-4618675";
export const LODGE_PHONE_RAW = "+9779864618675";
export const LODGE_WHATSAPP = "9779864618675";
export const LODGE_EMAIL = "";
export const LODGE_FACEBOOK = "https://www.facebook.com/karnaliviewlodge/";

export const LODGE_ADDRESS = {
  en: "Chisapani, Kailali, Sudurpashchim Province 10900, Nepal",
  ne: "चिसापानी, कैलाली, सुदूरपश्चिम प्रदेश १०९००, नेपाल",
};

export const LODGE_COORDINATES = {
  lat: 28.6406,
  lng: 81.2694,
};

export const LODGE_RATING = 4.3;
export const LODGE_REVIEW_COUNT = 111;

export const NAV_LINKS = [
  { href: "/rooms", labelKey: "nav.roomsShort" },
  { href: "/about", labelKey: "nav.about" },
  { href: "/blog", labelKey: "nav.blog" },
  { href: "/contact", labelKey: "nav.contact" },
] as const;

export const CHECK_IN_TIME = "14:00";
export const CHECK_OUT_TIME = "11:00";

export const LOCALES = ["en", "ne"] as const;
export const LODGE_TIME_ZONE = "Asia/Kathmandu";

export const ENQUIRY_STATUSES = [
  "new",
  "contacted",
  "confirmed",
  "cancelled",
] as const;

export const ENQUIRY_STATUS_LABELS = {
  new: "New",
  contacted: "Contacted",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
} as const;

export const BOOKING_LIMITS = {
  maxNights: 30,
  advanceDays: 365,
  guestNameMinLength: 2,
  guestNameMaxLength: 80,
  phoneMinDigits: 7,
  phoneMaxDigits: 15,
  messageMaxLength: 500,
} as const;

export const API_BASE_PATH = "/api/v1";
export const AVAILABILITY_LOOKAHEAD_DAYS = 180;

/** API errors the guest can fix in the form; anything else falls back to phone/WhatsApp. */
export const ENQUIRY_ERROR_OUTCOMES: Partial<Record<ClientErrorCode, EnquiryOutcome>> = {
  UNAVAILABLE: "unavailable",
  VALIDATION_ERROR: "invalid",
  INVALID_DATES: "invalid",
  RATE_LIMITED: "rate-limited",
};

export const ADMIN_NAV_LINKS = [
  { href: "/admin", label: "Enquiries" },
  { href: "/admin/availability", label: "Availability" },
] as const;

export const IDLE_ACTION_STATE: ActionState = { status: "idle" };

export const GOOGLE_REVIEW_URL =
  "https://www.google.com/maps/place/Karnali+View+Lodge,+Chisapani/@28.6425816,81.2804832,17z/data=!4m8!3m7!1s0x39a26ffe84ec6b37:0x569310af148c51e5!8m2!3d28.6425816!4d81.2804832!9m1!1b1!16s%2Fg%2F11lzz75h64";
