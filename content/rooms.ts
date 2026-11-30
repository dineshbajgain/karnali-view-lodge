import type { Room } from "@/types";

export const rooms: Room[] = [
  {
    slug: "deluxe-river-view",
    name: { en: "Deluxe River View", ne: "डिलक्स नदी दृश्य" },
    description: {
      en: "Wake up to panoramic views of the Karnali River and the iconic Karnali Bridge from your private balcony. This spacious air-conditioned room features a comfortable double bed, private bathroom with shower and free toiletries, and all the modern amenities you need for a relaxing stay.",
      ne: "आफ्नो निजी बालकनीबाट कर्णाली नदी र प्रतिष्ठित कर्णाली पुलको विहंगम दृश्यमा बिहानी उठ्नुहोस्। यो विशाल वातानुकूलित कोठामा आरामदायी डबल बेड, शावर र नि:शुल्क प्रसाधन सामग्रीसहित निजी बाथरुम र आरामदायी बसाइका लागि आवश्यक सबै आधुनिक सुविधाहरू छन्।",
    },
    shortDescription: {
      en: "Spacious room with panoramic Karnali River and bridge views from a private balcony.",
      ne: "निजी बालकनीबाट कर्णाली नदी र पुलको विहंगम दृश्यसहित विशाल कोठा।",
    },
    price: 3500,
    currency: "NPR",
    maxOccupancy: 2,
    bedConfig: { en: "1 Double Bed", ne: "१ डबल बेड" },
    roomSize: "24 sqm",
    amenities: ["ac", "wifi", "balcony", "privateBathroom", "shower", "toiletries", "riverView", "roomService"],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d4a8b8dbc?w=1200&h=800&fit=crop&q=80",
    ],
    view: "river",
    featured: true,
  },
  {
    slug: "standard-river-view",
    name: { en: "Standard River View", ne: "स्ट्यान्डर्ड नदी दृश्य" },
    description: {
      en: "Enjoy beautiful views of the Karnali River from this comfortable air-conditioned room. Featuring a private bathroom with shower, free Wi-Fi, and a cozy atmosphere, this room offers great value with stunning scenery.",
      ne: "यो आरामदायी वातानुकूलित कोठाबाट कर्णाली नदीको सुन्दर दृश्य आनन्द लिनुहोस्। शावरसहित निजी बाथरुम, नि:शुल्क वाइफाइ र आरामदायी वातावरणसहित, यो कोठाले अद्भुत दृश्यसँगै उत्कृष्ट मूल्य प्रदान गर्दछ।",
    },
    shortDescription: {
      en: "Comfortable room with Karnali River views and modern amenities.",
      ne: "कर्णाली नदीको दृश्य र आधुनिक सुविधासहित आरामदायी कोठा।",
    },
    price: 2500,
    currency: "NPR",
    maxOccupancy: 2,
    bedConfig: { en: "1 Double Bed", ne: "१ डबल बेड" },
    amenities: ["ac", "wifi", "privateBathroom", "shower", "toiletries", "riverView", "roomService"],
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop&q=80",
    ],
    view: "river",
    featured: true,
  },
  {
    slug: "standard-town-view",
    name: { en: "Standard Town View", ne: "स्ट्यान्डर्ड शहर दृश्य" },
    description: {
      en: "A comfortable and affordable room with views of the charming Chisapani town. Equipped with air conditioning, a private bathroom, and free Wi-Fi, this room is perfect for budget-conscious travelers seeking quality and comfort.",
      ne: "चिसापानी शहरको मनोरम दृश्यसहित आरामदायी र किफायती कोठा। वातानुकूलन, निजी बाथरुम र नि:शुल्क वाइफाइसहित, यो कोठा गुणस्तर र सुविधा खोज्ने बजेट-सचेत यात्रीहरूका लागि उत्तम छ।",
    },
    shortDescription: {
      en: "Affordable room with Chisapani town views and all essential amenities.",
      ne: "चिसापानी शहरको दृश्य र सबै आवश्यक सुविधासहित किफायती कोठा।",
    },
    price: 2000,
    currency: "NPR",
    maxOccupancy: 2,
    bedConfig: { en: "1 Double Bed", ne: "१ डबल बेड" },
    amenities: ["ac", "wifi", "privateBathroom", "shower", "toiletries", "roomService"],
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587985064135-0366536eab42?w=1200&h=800&fit=crop&q=80",
    ],
    view: "town",
    featured: true,
  },
  {
    slug: "family-river-view",
    name: { en: "Family River View", ne: "पारिवारिक नदी दृश्य" },
    description: {
      en: "Our most spacious room, perfect for families. Enjoy expansive Karnali River views from a generous balcony while your family relaxes in this well-appointed room with twin beds, air conditioning, and a private bathroom.",
      ne: "परिवारको लागि उत्तम हाम्रो सबैभन्दा विशाल कोठा। ट्विन बेड, वातानुकूलन र निजी बाथरुमसहित यो राम्रोसँग सुसज्जित कोठामा आफ्नो परिवारले आराम गर्दा विशाल बालकनीबाट कर्णाली नदीको फराकिलो दृश्य आनन्द लिनुहोस्।",
    },
    shortDescription: {
      en: "Spacious family room with twin beds and panoramic river views.",
      ne: "ट्विन बेड र विहंगम नदी दृश्यसहित विशाल पारिवारिक कोठा।",
    },
    price: 4500,
    currency: "NPR",
    maxOccupancy: 4,
    bedConfig: { en: "2 Single Beds", ne: "२ सिंगल बेड" },
    roomSize: "32 sqm",
    amenities: ["ac", "wifi", "balcony", "privateBathroom", "shower", "toiletries", "riverView", "roomService"],
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1200&h=800&fit=crop&q=80",
    ],
    view: "river",
  },
];

export const amenityLabels: Record<string, { en: string; ne: string; icon: string }> = {
  ac: { en: "Air Conditioning", ne: "वातानुकूलन", icon: "Snowflake" },
  wifi: { en: "Free Wi-Fi", ne: "नि:शुल्क वाइफाइ", icon: "Wifi" },
  balcony: { en: "Private Balcony", ne: "निजी बालकनी", icon: "Fence" },
  privateBathroom: { en: "Private Bathroom", ne: "निजी बाथरुम", icon: "Bath" },
  shower: { en: "Hot Shower", ne: "तातो शावर", icon: "ShowerHead" },
  toiletries: { en: "Free Toiletries", ne: "नि:शुल्क प्रसाधन", icon: "Sparkles" },
  riverView: { en: "River View", ne: "नदी दृश्य", icon: "Mountain" },
  roomService: { en: "Room Service", ne: "कोठा सेवा", icon: "ConciergeBell" },
  parking: { en: "Free Parking", ne: "नि:शुल्क पार्किङ", icon: "Car" },
  housekeeping: { en: "Daily Housekeeping", ne: "दैनिक सरसफाइ", icon: "Sparkle" },
};
