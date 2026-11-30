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
  { href: "/", labelKey: "nav.home" },
  { href: "/about", labelKey: "nav.about" },
  { href: "/rooms", labelKey: "nav.rooms" },
  { href: "/gallery", labelKey: "nav.gallery" },
  { href: "/facilities", labelKey: "nav.facilities" },
  { href: "/contact", labelKey: "nav.contact" },
  { href: "/blog", labelKey: "nav.blog" },
] as const;

export const CHECK_IN_TIME = "14:00";
export const CHECK_OUT_TIME = "11:00";
