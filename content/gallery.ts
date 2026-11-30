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
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "Karnali View Lodge exterior with Karnali River in background",
      ne: "पृष्ठभूमिमा कर्णाली नदीसहित कर्णाली व्यू लजको बाहिरी दृश्य",
    },
    category: "exterior",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "Karnali View Lodge building front view",
      ne: "कर्णाली व्यू लज भवनको अगाडिको दृश्य",
    },
    category: "exterior",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "Comfortable air-conditioned room at Karnali View Lodge",
      ne: "कर्णाली व्यू लजमा आरामदायी वातानुकूलित कोठा",
    },
    category: "rooms",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "Room with river view balcony at Karnali View Lodge",
      ne: "कर्णाली व्यू लजमा नदी दृश्य बालकनीसहित कोठा",
    },
    category: "rooms",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "On-site restaurant and dining area at Karnali View Lodge",
      ne: "कर्णाली व्यू लजमा रेस्टुरेन्ट र भोजन क्षेत्र",
    },
    category: "dining",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "Outdoor dining with river views at Karnali View Lodge",
      ne: "कर्णाली व्यू लजमा नदी दृश्यसहित बाहिरी भोजन",
    },
    category: "dining",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "Scenic Karnali River view from the lodge",
      ne: "लजबाट कर्णाली नदीको रमणीय दृश्य",
    },
    category: "views",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "Iconic Karnali Bridge at sunset viewed from the lodge",
      ne: "लजबाट सूर्यास्तमा प्रतिष्ठित कर्णाली पुलको दृश्य",
    },
    category: "views",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "Sunrise over the Karnali River from lodge balcony",
      ne: "लजको बालकनीबाट कर्णाली नदीमाथि सूर्योदय",
    },
    category: "views",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "Lush green hills surrounding Chisapani",
      ne: "चिसापानी वरपरका हरियाली डाँडाहरू",
    },
    category: "surroundings",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "Bardiya National Park wildlife safari near the lodge",
      ne: "लज नजिकै बर्दिया राष्ट्रिय निकुञ्ज वन्यजन्तु सफारी",
    },
    category: "surroundings",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200&h=800&fit=crop&q=80",
    alt: {
      en: "Charming Chisapani town view from the lodge",
      ne: "लजबाट चिसापानी शहरको मनोरम दृश्य",
    },
    category: "surroundings",
    width: 1200,
    height: 800,
  },
];
