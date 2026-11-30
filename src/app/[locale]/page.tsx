import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo";
import { SITE_NAME } from "@/lib/constants";
import { Hero } from "@/components/sections/Hero";

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    title:
      locale === "en"
        ? "Karnali View Lodge — Best Hotel in Chisapani, Kailali | River View Rooms"
        : "कर्णाली व्यू लज — चिसापानी, कैलालीको उत्कृष्ट होटल | नदी दृश्य कोठा",
    description:
      locale === "en"
        ? "Book river-view AC rooms at Karnali View Lodge, Chisapani, Kailali. Stunning Karnali River & bridge views, free Wi-Fi, restaurant, near Bardiya National Park. From NPR 2,000/night."
        : "चिसापानी, कैलालीमा कर्णाली व्यू लजमा नदी दृश्य वातानुकूलित कोठा बुक गर्नुहोस्। कर्णाली नदी र पुलको अद्भुत दृश्य, नि:शुल्क वाइफाइ, रेस्टुरेन्ट, बर्दिया राष्ट्रिय निकुञ्ज नजिक। प्रति रात रु २,०००  देखि।",
    locale: locale as "en" | "ne",
  });
}
import { Introduction } from "@/components/sections/Introduction";
import { FeaturedRooms } from "@/components/sections/FeaturedRooms";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FacilitiesSection } from "@/components/sections/Facilities";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Attractions } from "@/components/sections/Attractions";
import { Testimonials } from "@/components/sections/Testimonials";
import { LocationMap } from "@/components/sections/LocationMap";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import {
  generateLodgingBusinessJsonLd,
  generateFAQJsonLd,
} from "@/lib/seo";

export const instant = false;

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const faqs =
    locale === "en"
      ? [
          {
            question: "Where is Karnali View Lodge located?",
            answer:
              "Karnali View Lodge is located in Chisapani, Kailali district, Sudurpashchim Province, Nepal. It is about 78 km from Dhangadhi Airport and near the famous Karnali Bridge.",
          },
          {
            question: "What is the room price at Karnali View Lodge?",
            answer:
              "Room prices start from NPR 2,000 per night for a Standard Town View room. River View rooms start from NPR 2,500 and the Deluxe River View is NPR 3,500 per night. All rooms include AC, free Wi-Fi, and private bathroom.",
          },
          {
            question: "How do I book a room at Karnali View Lodge?",
            answer:
              "You can book by calling +977-986-4618675 or via WhatsApp. Select your preferred room and dates, then contact us directly to confirm availability and complete your reservation.",
          },
          {
            question: "Is Karnali View Lodge near Bardiya National Park?",
            answer:
              "Yes, Karnali View Lodge in Chisapani is a convenient base for visiting Bardiya National Park, one of Nepal's premier wildlife destinations known for Bengal tigers, one-horned rhinos, and Gangetic dolphins.",
          },
          {
            question: "What amenities are available at Karnali View Lodge?",
            answer:
              "All rooms include air conditioning, free Wi-Fi, private bathroom with hot shower, free toiletries, and room service. The lodge also offers free parking, an on-site restaurant, and a 24-hour front desk.",
          },
          {
            question: "Does Karnali View Lodge have river view rooms?",
            answer:
              "Yes, most rooms offer stunning views of the Karnali River and the iconic Karnali Bridge. The Deluxe and Standard River View rooms include private balconies overlooking the river.",
          },
        ]
      : [
          {
            question: "कर्णाली व्यू लज कहाँ अवस्थित छ?",
            answer:
              "कर्णाली व्यू लज नेपालको सुदूरपश्चिम प्रदेश, कैलाली जिल्लाको चिसापानीमा अवस्थित छ। यो धनगढी विमानस्थलबाट करिब ७८ किमी र प्रसिद्ध कर्णाली पुल नजिक छ।",
          },
          {
            question: "कर्णाली व्यू लजमा कोठाको मूल्य कति हो?",
            answer:
              "कोठाको मूल्य प्रति रात रु २,००० बाट सुरु हुन्छ। नदी दृश्य कोठा रु २,५०० र डिलक्स नदी दृश्य रु ३,५०० प्रति रात। सबै कोठामा वातानुकूलन, नि:शुल्क वाइफाइ र निजी बाथरुम समावेश छ।",
          },
          {
            question: "कर्णाली व्यू लजमा कोठा कसरी बुक गर्ने?",
            answer:
              "तपाईं +977-986-4618675 मा कल गरेर वा व्हाट्सएपमार्फत बुक गर्न सक्नुहुन्छ। आफ्नो मनपर्ने कोठा र मिति छनोट गर्नुहोस्, त्यसपछि उपलब्धता पुष्टि गर्न सिधै सम्पर्क गर्नुहोस्।",
          },
        ];

  return (
    <>
      <SEOJsonLd data={generateLodgingBusinessJsonLd()} />
      <SEOJsonLd data={generateFAQJsonLd(faqs)} />
      <Hero />
      <Introduction />
      <FeaturedRooms />
      <WhyChooseUs />
      <FacilitiesSection />
      <GalleryPreview />
      <Attractions />
      <Testimonials />
      <LocationMap />
      <BookingCTA />
    </>
  );
}
