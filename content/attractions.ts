import type { Attraction } from "@/types";

export const attractions: Attraction[] = [
  {
    id: "karnali-bridge",
    name: {
      en: "Karnali Bridge (Chisapani)",
      ne: "कर्णाली पुल (चिसापानी)",
    },
    description: {
      en: "The iconic Karnali Bridge is located right next to the lodge — one of the most significant landmarks and sightseeing spots in far-western Nepal. Watch the sunset paint the sky over the bridge and the river below.",
      ne: "प्रतिष्ठित कर्णाली पुल लजको ठीक छेउमा अवस्थित छ — सुदूरपश्चिम नेपालको सबैभन्दा महत्त्वपूर्ण ल्यान्डमार्क र दर्शनीय स्थलमध्ये एक। पुल र तलको नदीमाथि सूर्यास्तको रंगीन दृश्य हेर्नुहोस्।",
    },
    distance: "Adjacent",
    image: "https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=800&h=600&fit=crop&q=80",
  },
  {
    id: "bardiya-national-park",
    name: {
      en: "Bardiya National Park",
      ne: "बर्दिया राष्ट्रिय निकुञ्ज",
    },
    description: {
      en: "One of Nepal's largest and most undisturbed national parks, home to Bengal tigers, one-horned rhinoceros, wild elephants, and over 500 species of birds. The lodge is a perfect base for safari excursions.",
      ne: "नेपालको सबैभन्दा ठूलो र कम अशान्त राष्ट्रिय निकुञ्जमध्ये एक, बंगाल बाघ, एक सिंगे गैंडा, जंगली हात्ती र ५०० भन्दा बढी प्रजातिका चराहरूको घर। लज सफारी भ्रमणका लागि उत्तम आधार हो।",
    },
    distance: "Nearby (across the river)",
    image: "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=800&h=600&fit=crop&q=80",
  },
  {
    id: "karnali-river",
    name: {
      en: "Karnali River",
      ne: "कर्णाली नदी",
    },
    description: {
      en: "Nepal's longest river flows majestically right before the lodge. The Karnali is renowned for rafting adventures, fishing, and its breathtaking natural beauty through deep gorges and lush valleys.",
      ne: "नेपालको सबैभन्दा लामो नदी लजको ठीक अगाडि भव्य रूपमा बग्छ। कर्णाली नदी र्याफ्टिङ साहसिक, माछा मार्ने र गहिरो घाँटी र हरियाली उपत्यकाहरूमार्फत यसको मनमोहक प्राकृतिक सुन्दरताका लागि प्रसिद्ध छ।",
    },
    distance: "Direct view from lodge",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop&q=80",
  },
  {
    id: "dhangadhi-airport",
    name: {
      en: "Dhangadhi Airport",
      ne: "धनगढी विमानस्थल",
    },
    description: {
      en: "The nearest airport with regular domestic flights connecting to Kathmandu and other major cities. Located approximately 78 km from Chisapani with good road connectivity.",
      ne: "काठमाडौं र अन्य प्रमुख शहरहरूसँग जोड्ने नियमित घरेलु उडानसहित नजिकको विमानस्थल। चिसापानीबाट लगभग ७८ किमी टाढा राम्रो सडक सम्पर्कसहित।",
    },
    distance: "78 km",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=800&h=600&fit=crop&q=80",
  },
];
