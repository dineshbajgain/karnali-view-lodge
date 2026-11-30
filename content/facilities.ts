import type { Facility } from "@/types";

export const facilities: Facility[] = [
  {
    id: "wifi",
    name: { en: "Free Wi-Fi", ne: "नि:शुल्क वाइफाइ" },
    description: {
      en: "Complimentary high-speed Wi-Fi available in all rooms and public areas.",
      ne: "सबै कोठा र सार्वजनिक क्षेत्रमा नि:शुल्क हाई-स्पीड वाइफाइ उपलब्ध।",
    },
    icon: "Wifi",
    category: "accommodation",
  },
  {
    id: "ac",
    name: { en: "Air Conditioning", ne: "वातानुकूलन" },
    description: {
      en: "All rooms are equipped with modern air conditioning for your comfort.",
      ne: "तपाईंको सुविधाका लागि सबै कोठामा आधुनिक वातानुकूलन सुविधा।",
    },
    icon: "Snowflake",
    category: "accommodation",
  },
  {
    id: "parking",
    name: { en: "Free Parking", ne: "नि:शुल्क पार्किङ" },
    description: {
      en: "Complimentary private on-site parking for all guests.",
      ne: "सबै पाहुनाहरूका लागि नि:शुल्क निजी पार्किङ।",
    },
    icon: "Car",
    category: "property",
  },
  {
    id: "frontDesk",
    name: { en: "24-Hour Front Desk", ne: "२४ घण्टे फ्रन्ट डेस्क" },
    description: {
      en: "Our friendly staff is available around the clock to assist you.",
      ne: "हाम्रो मित्रवत कर्मचारी तपाईंलाई सहयोग गर्न चौबीसै घण्टा उपलब्ध छ।",
    },
    icon: "Clock",
    category: "services",
  },
  {
    id: "roomService",
    name: { en: "Room Service", ne: "कोठा सेवा" },
    description: {
      en: "Enjoy meals and refreshments delivered directly to your room.",
      ne: "आफ्नो कोठामा सिधै खाना र पेय पदार्थ प्राप्त गर्नुहोस्।",
    },
    icon: "ConciergeBell",
    category: "services",
  },
  {
    id: "housekeeping",
    name: { en: "Daily Housekeeping", ne: "दैनिक सरसफाइ" },
    description: {
      en: "Professional housekeeping service to keep your room fresh and clean.",
      ne: "तपाईंको कोठा ताजा र सफा राख्न पेशेवर सरसफाइ सेवा।",
    },
    icon: "Sparkles",
    category: "services",
  },
  {
    id: "restaurant",
    name: { en: "On-Site Restaurant", ne: "रेस्टुरेन्ट" },
    description: {
      en: "Serving authentic Nepali cuisine, vegetarian and non-vegetarian dishes, from breakfast through late-night meals.",
      ne: "बिहानको खानादेखि रातिको खानासम्म प्रामाणिक नेपाली व्यञ्जन, शाकाहारी र मासाहारी परिकार।",
    },
    icon: "UtensilsCrossed",
    category: "dining",
  },
  {
    id: "outdoorDining",
    name: { en: "Outdoor Seating", ne: "बाहिरी बसाइ" },
    description: {
      en: "Enjoy your meals with scenic river views at our outdoor dining area.",
      ne: "हाम्रो बाहिरी भोजन क्षेत्रमा नदीको रमणीय दृश्यसहित खाना आनन्द लिनुहोस्।",
    },
    icon: "TreePine",
    category: "dining",
  },
  {
    id: "balcony",
    name: { en: "Private Balconies", ne: "निजी बालकनी" },
    description: {
      en: "Select rooms feature private balconies with stunning river or town views.",
      ne: "चयन गरिएका कोठाहरूमा नदी वा शहरको अद्भुत दृश्यसहित निजी बालकनी।",
    },
    icon: "Fence",
    category: "accommodation",
  },
  {
    id: "security",
    name: { en: "24-Hour Security", ne: "२४ घण्टे सुरक्षा" },
    description: {
      en: "Round-the-clock security for your peace of mind.",
      ne: "तपाईंको मनको शान्तिका लागि चौबीसै घण्टा सुरक्षा।",
    },
    icon: "Shield",
    category: "property",
  },
  {
    id: "smokeFree",
    name: { en: "Smoke-Free Property", ne: "धूम्रपान-मुक्त" },
    description: {
      en: "We maintain a smoke-free environment throughout the property.",
      ne: "हामी सम्पूर्ण सम्पत्तिमा धूम्रपान-मुक्त वातावरण कायम राख्छौं।",
    },
    icon: "Ban",
    category: "property",
  },
];
