export type GalleryCategory = "exterior" | "rooms" | "dining" | "views" | "surroundings";

export interface GalleryImage {
  src: string;
  alt: { en: string; ne: string };
  category: GalleryCategory;
  width: number;
  height: number;
}

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/lodge-exterior-1.jpg",
    alt: {
      en: "Karnali View Lodge exterior with Karnali River in background",
      ne: "पृष्ठभूमिमा कर्णाली नदीसहित कर्णाली व्यू लजको बाहिरी दृश्य",
    },
    category: "exterior",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/lodge-exterior-2.jpg",
    alt: {
      en: "Karnali View Lodge building front view",
      ne: "कर्णाली व्यू लज भवनको अगाडिको दृश्य",
    },
    category: "exterior",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/room-interior-1.jpg",
    alt: {
      en: "Comfortable air-conditioned room at Karnali View Lodge",
      ne: "कर्णाली व्यू लजमा आरामदायी वातानुकूलित कोठा",
    },
    category: "rooms",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/room-interior-2.jpg",
    alt: {
      en: "Room with river view balcony at Karnali View Lodge",
      ne: "कर्णाली व्यू लजमा नदी दृश्य बालकनीसहित कोठा",
    },
    category: "rooms",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/dining-area.jpg",
    alt: {
      en: "On-site restaurant and dining area at Karnali View Lodge",
      ne: "कर्णाली व्यू लजमा रेस्टुरेन्ट र भोजन क्षेत्र",
    },
    category: "dining",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/outdoor-seating.jpg",
    alt: {
      en: "Outdoor dining with river views at Karnali View Lodge",
      ne: "कर्णाली व्यू लजमा नदी दृश्यसहित बाहिरी भोजन",
    },
    category: "dining",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/karnali-river.jpg",
    alt: {
      en: "Scenic Karnali River view from the lodge",
      ne: "लजबाट कर्णाली नदीको रमणीय दृश्य",
    },
    category: "views",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/karnali-bridge.jpg",
    alt: {
      en: "Iconic Karnali Bridge at sunset viewed from the lodge",
      ne: "लजबाट सूर्यास्तमा प्रतिष्ठित कर्णाली पुलको दृश्य",
    },
    category: "views",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/sunrise-view.jpg",
    alt: {
      en: "Sunrise over the Karnali River from lodge balcony",
      ne: "लजको बालकनीबाट कर्णाली नदीमाथि सूर्योदय",
    },
    category: "views",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/green-hills.jpg",
    alt: {
      en: "Lush green hills surrounding Chisapani",
      ne: "चिसापानी वरपरका हरियाली डाँडाहरू",
    },
    category: "surroundings",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/bardiya-national-park.jpg",
    alt: {
      en: "Bardiya National Park wildlife safari near the lodge",
      ne: "लज नजिकै बर्दिया राष्ट्रिय निकुञ्ज वन्यजन्तु सफारी",
    },
    category: "surroundings",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/chisapani-town.jpg",
    alt: {
      en: "Charming Chisapani town view from the lodge",
      ne: "लजबाट चिसापानी शहरको मनोरम दृश्य",
    },
    category: "surroundings",
    width: 1200,
    height: 800,
  },
];
