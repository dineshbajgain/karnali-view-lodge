import type { LocaleString } from "@/types/common";

export interface BlogPost {
  slug: string;
  title: LocaleString;
  excerpt: LocaleString;
  content: LocaleString;
  image: string;
  imageAlt: LocaleString;
  category: "travel-guide" | "attractions" | "culture" | "tips";
  publishedAt: string;
  readingTime: number;
}

export const categoryLabels: Record<
  BlogPost["category"],
  LocaleString
> = {
  "travel-guide": { en: "Travel Guide", ne: "यात्रा गाइड" },
  attractions: { en: "Attractions", ne: "आकर्षणहरू" },
  culture: { en: "Culture", ne: "संस्कृति" },
  tips: { en: "Travel Tips", ne: "यात्रा सुझाव" },
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-reach-chisapani-kailali",
    title: {
      en: "How to Reach Chisapani, Kailali — Complete Travel Guide",
      ne: "चिसापानी, कैलाली कसरी पुग्ने — पूर्ण यात्रा गाइड",
    },
    excerpt: {
      en: "Plan your journey to Chisapani with our guide covering flights to Dhangadhi, bus routes from Kathmandu, and local transport options from Dhangadhi to Chisapani.",
      ne: "धनगढीमा उडान, काठमाडौंबाट बस मार्ग र धनगढीबाट चिसापानी पुग्ने स्थानीय यातायात विकल्पहरू समेटेर चिसापानीमा आफ्नो यात्रा योजना बनाउनुहोस्।",
    },
    content: {
      en: `## Getting to Chisapani, Kailali

Chisapani is a scenic town in Kailali district, Sudurpashchim Province, Nepal — famous for the Karnali Bridge and stunning river views. Here's how to get there.

### By Air — Dhangadhi Airport

The nearest airport is **Dhangadhi Airport (DHI)**, approximately 78 km from Chisapani. Multiple daily flights connect Dhangadhi to Kathmandu (about 1 hour 20 minutes). Airlines operating this route include Buddha Air and Yeti Airlines.

**From Dhangadhi to Chisapani:** Take a local bus or hire a private vehicle. The drive takes approximately 2–2.5 hours via the Mahendra Highway (East-West Highway). The road is paved and in good condition.

### By Bus — From Kathmandu

Long-distance night buses operate daily from Kathmandu to Dhangadhi and Chisapani. The journey takes approximately 12–14 hours.

- **Deluxe buses** depart from Kathmandu's Gongabu Bus Park in the evening
- **Tourist coaches** offer more comfortable seating with AC
- **Cost:** NPR 1,500–3,000 depending on bus type

You can also take a bus directly to **Chisapani** — many buses heading to Dhangadhi pass through Chisapani as it sits on the Mahendra Highway.

### By Private Vehicle

If you're driving from Kathmandu, the route via Kohalpur–Nepalgunj takes approximately 10–12 hours. The Mahendra Highway is the main route through the Terai, and Chisapani is well-marked.

### Local Transport in Chisapani

Chisapani is a small town — most places are within walking distance. Auto-rickshaws and local tempos are available for short trips. **Karnali View Lodge** is conveniently located near the main highway and the Karnali Bridge.

### Best Time to Visit

- **October–March:** Pleasant weather, clear skies, ideal for sightseeing
- **April–June:** Warm but good for river activities
- **July–September:** Monsoon season — lush greenery but heavy rainfall

### Where to Stay

[Karnali View Lodge](/rooms) offers comfortable AC rooms with stunning views of the Karnali River and bridge. Book by calling +977-986-4618675 or via WhatsApp.`,
      ne: `## चिसापानी, कैलाली कसरी पुग्ने

चिसापानी नेपालको सुदूरपश्चिम प्रदेश, कैलाली जिल्लामा एक दर्शनीय सहर हो — कर्णाली पुल र अद्भुत नदी दृश्यका लागि प्रसिद्ध। यहाँ कसरी पुग्ने भनेर जानकारी दिइएको छ।

### हवाई मार्गबाट — धनगढी विमानस्थल

नजिकको विमानस्थल **धनगढी विमानस्थल (DHI)** हो, चिसापानीबाट लगभग ७८ किमी टाढा। धनगढी र काठमाडौं बीच दैनिक धेरै उडानहरू छन् (लगभग १ घण्टा २० मिनेट)। बुद्ध एयर र यती एयरलाइन्सले यो मार्गमा सेवा प्रदान गर्छन्।

**धनगढीबाट चिसापानी:** स्थानीय बस लिनुहोस् वा निजी गाडी भाडामा लिनुहोस्। महेन्द्र राजमार्गबाट यात्रा लगभग २–२.५ घण्टा लाग्छ।

### बसबाट — काठमाडौंबाट

काठमाडौंबाट धनगढी र चिसापानी जाने लामो दूरीका रात्रि बसहरू दैनिक चल्छन्। यात्रामा लगभग १२–१४ घण्टा लाग्छ।

- **डिलक्स बसहरू** साँझमा काठमाडौंको गोंगबु बस पार्कबाट छुट्छन्
- **पर्यटक कोचहरू** वातानुकूलनसहित अधिक आरामदायी सिट प्रदान गर्छन्
- **लागत:** बसको प्रकार अनुसार रु १,५००–३,०००

### चिसापानीमा स्थानीय यातायात

चिसापानी सानो सहर हो — धेरैजसो स्थानहरू हिँडेर पुग्न सकिन्छ। **कर्णाली व्यू लज** मुख्य राजमार्ग र कर्णाली पुल नजिक सुविधाजनक स्थानमा छ।

### भ्रमणको उत्तम समय

- **अक्टोबर–मार्च:** रमाइलो मौसम, स्वच्छ आकाश
- **अप्रिल–जुन:** न्यानो तर नदी गतिविधिका लागि राम्रो
- **जुलाई–सेप्टेम्बर:** वर्षा ऋतु — हरियो वातावरण तर भारी वर्षा

### कहाँ बस्ने

[कर्णाली व्यू लज](/rooms) मा कर्णाली नदी र पुलको अद्भुत दृश्यसहित आरामदायी वातानुकूलित कोठाहरू उपलब्ध छन्। +977-986-4618675 मा कल गरेर बुक गर्नुहोस्।`,
    },
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&h=630&fit=crop&q=80",
    imageAlt: {
      en: "Road through the Terai plains of Nepal heading to Chisapani",
      ne: "चिसापानीतर्फ जाने नेपालको तराई मैदान भएर जाने बाटो",
    },
    category: "travel-guide",
    publishedAt: "2026-11-15",
    readingTime: 5,
  },
  {
    slug: "bardiya-national-park-safari-guide",
    title: {
      en: "Bardiya National Park Safari Guide — Tigers, Rhinos & Wildlife",
      ne: "बर्दिया राष्ट्रिय निकुञ्ज सफारी गाइड — बाघ, गैंडा र वन्यजन्तु",
    },
    excerpt: {
      en: "Discover Bardiya National Park — Nepal's best-kept wildlife secret. Plan your jungle safari for Bengal tigers, one-horned rhinos, Gangetic dolphins, and over 500 bird species.",
      ne: "बर्दिया राष्ट्रिय निकुञ्ज पत्ता लगाउनुहोस् — नेपालको उत्कृष्ट वन्यजन्तु रहस्य। बंगाल बाघ, एक सिंगे गैंडा, गंगा डल्फिन र ५०० भन्दा बढी चरा प्रजातिका लागि जंगल सफारी योजना बनाउनुहोस्।",
    },
    content: {
      en: `## Bardiya National Park — Nepal's Wildlife Paradise

Bardiya National Park is the largest undisturbed protected area in Nepal's Terai, covering 968 square kilometers of dense sal forest, grasslands, and riverine habitats. It's often called Nepal's best-kept wildlife secret.

### Why Visit Bardiya?

Unlike the more crowded Chitwan, Bardiya offers a wilder, more authentic safari experience:

- **Bengal Tigers** — Bardiya has the highest density of wild tigers in Nepal
- **One-Horned Rhinoceros** — Successfully reintroduced and thriving
- **Wild Elephants** — Herds roam freely in the park
- **Gangetic Dolphins** — Rare freshwater dolphins in the Karnali River
- **500+ Bird Species** — A birdwatcher's paradise
- **Gharial Crocodiles** — Found in the Karnali and Babai rivers

### Safari Activities

**Jungle Walk (Half Day)**
Walk through sal forests with experienced guides. Best for birdwatching and spotting deer, monkeys, and wild boar. 

**Jeep Safari (Full Day)**
Cover more ground in a 4x4 vehicle. Best chance of seeing tigers, rhinos, and elephants. Available from Thakurdwara entrance.

**Elephant Safari**
Get close to wildlife from the back of a trained elephant. Ideal for rhino sighting in the tall grasslands.

**Canoe Trip on Karnali River**
Float down the Karnali River to spot gharial crocodiles, Gangetic dolphins, and waterbirds.

**Night Safari**
Spot nocturnal wildlife including leopards, civets, and owls.

### Best Time for Safari

- **October–November:** Best overall — pleasant weather, animals near water
- **February–April:** Excellent — dry season, grass is short, easy spotting
- **December–January:** Good but cold mornings

### How to Get There from Karnali View Lodge

Bardiya National Park is located across the Karnali River from Chisapani. The main entrance at Thakurdwara is accessible by local transport. [Karnali View Lodge](/rooms) in Chisapani is a perfect base for your safari — enjoy comfortable rooms after your jungle adventure.

### Park Fees

- **Entry Fee (Foreigners):** NPR 1,500 per day
- **Entry Fee (SAARC):** NPR 750 per day
- **Entry Fee (Nepali):** NPR 100 per day
- **Guide Fee:** NPR 1,500–2,500 per day

### Where to Stay

Stay at [Karnali View Lodge](/rooms) in Chisapani for comfortable accommodation with river views. After a day of safari, relax on your balcony watching the Karnali River. [Contact us](/contact) to plan your safari trip.`,
      ne: `## बर्दिया राष्ट्रिय निकुञ्ज — नेपालको वन्यजन्तु स्वर्ग

बर्दिया राष्ट्रिय निकुञ्ज नेपालको तराईमा सबैभन्दा ठूलो अबाधित संरक्षित क्षेत्र हो, जसले ९६८ वर्ग किलोमिटर घना साल वन, घाँसे मैदान र नदी किनारका बासस्थानहरू ओगटेको छ।

### बर्दिया किन जाने?

चितवनभन्दा कम भीड, बर्दियाले अधिक जंगली सफारी अनुभव प्रदान गर्छ:

- **बंगाल बाघ** — नेपालमा जंगली बाघको उच्चतम घनत्व
- **एक सिंगे गैंडा** — सफलतापूर्वक पुनर्स्थापित
- **जंगली हात्ती** — निकुञ्जमा स्वतन्त्र रूपमा घुम्छन्
- **गंगा डल्फिन** — कर्णाली नदीमा दुर्लभ मीठा पानीका डल्फिन
- **५००+ चरा प्रजाति** — चरा अवलोकनकर्ताको स्वर्ग

### सफारी गतिविधिहरू

**जंगल वाक (आधा दिन)** — अनुभवी गाइडसहित साल वनमा हिँड्नुहोस्।

**जीप सफारी (पूरा दिन)** — बाघ, गैंडा र हात्ती देख्ने उत्तम मौका।

**कर्णाली नदीमा डुंगा यात्रा** — घडियाल गोही, गंगा डल्फिन र पानीका चराहरू हेर्नुहोस्।

### कर्णाली व्यू लजबाट कसरी पुग्ने

बर्दिया राष्ट्रिय निकुञ्ज चिसापानीबाट कर्णाली नदी पारि अवस्थित छ। [कर्णाली व्यू लज](/rooms) सफारीका लागि उत्तम आधार शिविर हो।

### कहाँ बस्ने

सफारीपछि [कर्णाली व्यू लज](/rooms) मा आराम गर्नुहोस्। [सम्पर्क गर्नुहोस्](/contact) सफारी यात्रा योजना बनाउन।`,
    },
    image: "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=1200&h=630&fit=crop&q=80",
    imageAlt: {
      en: "Wildlife in Bardiya National Park, Nepal",
      ne: "बर्दिया राष्ट्रिय निकुञ्जमा वन्यजन्तु, नेपाल",
    },
    category: "attractions",
    publishedAt: "2026-11-10",
    readingTime: 7,
  },
  {
    slug: "karnali-bridge-history-and-views",
    title: {
      en: "Karnali Bridge, Chisapani — History, Views & Sunset Spot",
      ne: "कर्णाली पुल, चिसापानी — इतिहास, दृश्य र सूर्यास्त स्थल",
    },
    excerpt: {
      en: "Discover the iconic Karnali Bridge in Chisapani — Nepal's longest bridge, its engineering history, the best viewpoints, and why sunset here is magical.",
      ne: "चिसापानीमा प्रतिष्ठित कर्णाली पुल पत्ता लगाउनुहोस् — नेपालको सबैभन्दा लामो पुल, यसको इन्जिनियरिङ इतिहास, उत्तम दृश्यबिन्दुहरू र यहाँको सूर्यास्त किन जादुई छ।",
    },
    content: {
      en: `## Karnali Bridge — An Engineering Marvel in Chisapani

The Karnali Bridge, spanning the mighty Karnali River at Chisapani, is one of Nepal's most iconic landmarks and a must-visit for anyone traveling through far-western Nepal.

### History

The Karnali Bridge was built with Japanese assistance and completed in 1993. At **500 meters**, it was the longest single-tower, cable-stayed bridge in Asia at the time of construction. The bridge connects Kailali district with Bardiya district across the Karnali River.

### Engineering Facts

- **Length:** 500 meters
- **Type:** Single-tower, cable-stayed suspension bridge
- **Built:** 1993 with Japanese ODA assistance
- **River:** Spans the Karnali (Nepal's longest river at 507 km)
- **Significance:** Key link on the Mahendra Highway (East-West Highway)

### Best Viewpoints

**From Karnali View Lodge:** The lodge sits adjacent to the bridge, offering unobstructed views from room balconies and the dining area. The river-view rooms provide front-row seats to this engineering marvel.

**Riverside Walk:** Walk down to the river bank for a dramatic upward view of the bridge's cable structure against the sky.

**Bridge Walkway:** Walk across the bridge for panoramic views of the Karnali River flowing through the valley below.

### Sunset at Karnali Bridge

The sunset view from Chisapani is legendary. As the sun descends behind the hills, it paints the sky in shades of orange and gold, reflected in the Karnali River waters below the bridge. The best months for sunset photography are October through February when the skies are clear.

**Pro Tip:** Book a river-view room at [Karnali View Lodge](/rooms) and watch the sunset from your private balcony — no crowds, just pure magic.

### Photography Tips

- **Golden hour** (30 minutes before sunset) gives the best warm light
- **Wide-angle lens** captures the full bridge span with the river
- **Early morning** offers misty, atmospheric shots with low fog over the river
- **Night photography** — the bridge with star trails is spectacular

### Getting Here

The Karnali Bridge is at Chisapani on the Mahendra Highway, 78 km from Dhangadhi Airport. [Read our full travel guide](/blog/how-to-reach-chisapani-kailali) for detailed directions.

### Where to Stay

[Karnali View Lodge](/rooms) is the closest accommodation to the bridge — literally steps away. Enjoy bridge and river views from your room. [Book now](/contact) by calling +977-986-4618675.`,
      ne: `## कर्णाली पुल — चिसापानीमा एक इन्जिनियरिङ चमत्कार

कर्णाली पुल चिसापानीमा शक्तिशाली कर्णाली नदीमाथि फैलिएको नेपालको सबैभन्दा प्रतिष्ठित ल्यान्डमार्कहरूमध्ये एक हो।

### इतिहास

कर्णाली पुल जापानी सहयोगमा निर्माण गरिएको थियो र १९९३ मा पूरा भएको थियो। **५०० मिटर** लम्बाइमा, यो निर्माणको समयमा एशियाको सबैभन्दा लामो एकल-टावर, केबल-स्टेड पुल थियो।

### इन्जिनियरिङ तथ्य

- **लम्बाइ:** ५०० मिटर
- **प्रकार:** एकल-टावर, केबल-स्टेड सस्पेन्सन पुल
- **निर्माण:** १९९३ मा जापानी ओडीए सहयोगमा
- **नदी:** कर्णाली नदी (नेपालको सबैभन्दा लामो नदी, ५०७ किमी)

### उत्तम दृश्यबिन्दुहरू

**कर्णाली व्यू लजबाट:** लज पुलको छेउमै छ, कोठाको बालकनी र भोजन क्षेत्रबाट अबाधित दृश्य।

**नदी किनारमा हिँडाइ:** नदी किनारमा गएर पुलको केबल संरचनाको नाटकीय दृश्य हेर्नुहोस्।

### कर्णाली पुलमा सूर्यास्त

चिसापानीबाट सूर्यास्तको दृश्य किंवदन्ती हो। [कर्णाली व्यू लज](/rooms) मा नदी दृश्य कोठा बुक गर्नुहोस् र आफ्नो निजी बालकनीबाट सूर्यास्त हेर्नुहोस्।

### कसरी पुग्ने

कर्णाली पुल महेन्द्र राजमार्गमा चिसापानीमा छ, धनगढी विमानस्थलबाट ७८ किमी। [हाम्रो पूर्ण यात्रा गाइड पढ्नुहोस्](/blog/how-to-reach-chisapani-kailali)।

### कहाँ बस्ने

[कर्णाली व्यू लज](/rooms) पुलबाट सबैभन्दा नजिकको आवास हो। +977-986-4618675 मा कल गरेर [अहिले बुक गर्नुहोस्](/contact)।`,
    },
    image: "https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=1200&h=630&fit=crop&q=80",
    imageAlt: {
      en: "Karnali Bridge at sunset, Chisapani, Nepal",
      ne: "सूर्यास्तमा कर्णाली पुल, चिसापानी, नेपाल",
    },
    category: "attractions",
    publishedAt: "2026-11-05",
    readingTime: 6,
  },
  {
    slug: "things-to-do-in-chisapani-kailali",
    title: {
      en: "Top 10 Things to Do in Chisapani, Kailali — Local Guide",
      ne: "चिसापानी, कैलालीमा गर्ने शीर्ष १० कुराहरू — स्थानीय गाइड",
    },
    excerpt: {
      en: "From Karnali River sunset walks to Bardiya safaris and Tharu cultural experiences — the best activities and hidden gems in Chisapani, Kailali.",
      ne: "कर्णाली नदीमा सूर्यास्त हिँडाइदेखि बर्दिया सफारी र थारू सांस्कृतिक अनुभवसम्म — चिसापानी, कैलालीका उत्कृष्ट गतिविधि र लुकेका रत्नहरू।",
    },
    content: {
      en: `## Top 10 Things to Do in Chisapani, Kailali

Chisapani may be a small town, but it's packed with unforgettable experiences. Here are the top things to do during your stay.

### 1. Watch Sunset from the Karnali Bridge

The number one activity. Walk to the Karnali Bridge in the evening and watch the sky turn golden over Nepal's longest river. Better yet, book a [river-view room](/rooms) and watch from your balcony.

### 2. Bardiya National Park Safari

Cross the Karnali River to reach Bardiya National Park — one of Nepal's best wildlife destinations. Spot Bengal tigers, rhinos, wild elephants, and rare Gangetic dolphins. [Read our Bardiya guide](/blog/bardiya-national-park-safari-guide).

### 3. Karnali River Walk

Take an early morning walk along the Karnali River bank. The mist rising from the water, the sound of flowing water, and the distant hills create a peaceful atmosphere.

### 4. Visit Tharu Villages

The indigenous Tharu people have a rich culture. Visit nearby Tharu villages to experience their traditional houses, cuisine, and hospitality. The Tharu stick dance is particularly captivating.

### 5. River Fishing

The Karnali River is known for its fish — mahseer and golden mahseer in particular. Local fishermen can guide you to the best spots.

### 6. Birdwatching

The Karnali River corridor and nearby Bardiya forests host over 500 bird species. Bring binoculars and spot kingfishers, eagles, hornbills, and many more.

### 7. Try Local Tharu Cuisine

Don't miss the local Tharu food: dhikri (steamed rice bread), ghonghi (river snails), and fresh river fish curry. Many local restaurants in Chisapani serve authentic dishes.

### 8. Photography Walk

Chisapani offers incredible photo opportunities — the bridge at golden hour, river reflections, traditional villages, and the lush Terai landscape.

### 9. Visit the Local Market

The Chisapani bazaar is vibrant, especially on market days. Find fresh produce, local handicrafts, and experience the authentic far-western Nepal atmosphere.

### 10. Stargazing

Away from city lights, Chisapani offers surprisingly clear night skies. The terrace at [Karnali View Lodge](/rooms) is perfect for stargazing on clear nights.

### Where to Stay

[Karnali View Lodge](/rooms) is the ideal base for all these activities — comfortable rooms, great food, and a central location. [Contact us](/contact) to plan your Chisapani adventure.`,
      ne: `## चिसापानी, कैलालीमा गर्ने शीर्ष १० कुराहरू

चिसापानी सानो सहर हुन सक्छ, तर यो अविस्मरणीय अनुभवले भरिएको छ।

### १. कर्णाली पुलबाट सूर्यास्त हेर्नुहोस्

नम्बर एक गतिविधि। साँझमा कर्णाली पुलमा हिँड्नुहोस् र नेपालको सबैभन्दा लामो नदीमाथि आकाश सुनौलो हुँदै जाने हेर्नुहोस्। [नदी दृश्य कोठा](/rooms) बुक गर्नुहोस् र बालकनीबाट हेर्नुहोस्।

### २. बर्दिया राष्ट्रिय निकुञ्ज सफारी

कर्णाली नदी पारि बर्दिया राष्ट्रिय निकुञ्ज पुग्नुहोस्। बंगाल बाघ, गैंडा, जंगली हात्ती र दुर्लभ गंगा डल्फिन हेर्नुहोस्। [बर्दिया गाइड पढ्नुहोस्](/blog/bardiya-national-park-safari-guide)।

### ३. कर्णाली नदीमा बिहानको हिँडाइ

बिहान कर्णाली नदी किनारमा हिँड्नुहोस्। पानीबाट उठ्दो कुहिरो, बग्ने पानीको आवाज र टाढाका पहाडहरूले शान्तिपूर्ण वातावरण सिर्जना गर्छन्।

### ४. थारू गाउँ भ्रमण

स्थानीय थारू जनजातिको समृद्ध संस्कृति छ। थारू गाउँहरूमा परम्परागत घर, खानपान र आतिथ्य अनुभव गर्नुहोस्।

### ५. नदीमा माछा मार्ने

कर्णाली नदी माछाका लागि प्रसिद्ध छ — विशेषगरी महासेर।

### ६. चरा अवलोकन

कर्णाली नदी कोरिडोरमा ५०० भन्दा बढी चरा प्रजाति पाइन्छ।

### ७. स्थानीय थारू खाना

थारू खाना नछुटाउनुहोस्: ढिक्री, घोंगी, र ताजा नदीको माछा तरकारी।

### ८. फोटोग्राफी हिँडाइ

चिसापानीले अद्भुत फोटो अवसरहरू प्रदान गर्छ।

### ९. स्थानीय बजार भ्रमण

चिसापानी बजार जीवन्त छ, विशेषगरी हाट बजारको दिनमा।

### १०. ताराहरू हेर्ने

शहरको बत्तीबाट टाढा, चिसापानीले अचम्मको स्वच्छ रातको आकाश प्रदान गर्छ। [कर्णाली व्यू लज](/rooms) को छतबाट ताराहरू हेर्न उत्तम।

### कहाँ बस्ने

[कर्णाली व्यू लज](/rooms) यी सबै गतिविधिका लागि आदर्श आधार हो। [सम्पर्क गर्नुहोस्](/contact) आफ्नो चिसापानी साहसिक योजना बनाउन।`,
    },
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&h=630&fit=crop&q=80",
    imageAlt: {
      en: "Scenic view of Chisapani, Kailali with river and hills",
      ne: "नदी र पहाडसहित चिसापानी, कैलालीको दर्शनीय दृश्य",
    },
    category: "travel-guide",
    publishedAt: "2026-10-28",
    readingTime: 6,
  },
  {
    slug: "tharu-culture-far-western-nepal",
    title: {
      en: "Tharu Culture & Traditions in Far-Western Nepal",
      ne: "सुदूरपश्चिम नेपालमा थारू संस्कृति र परम्परा",
    },
    excerpt: {
      en: "Explore the rich cultural heritage of the Tharu people — indigenous to the Terai region of Nepal. Discover their traditional dances, cuisine, art, and hospitality.",
      ne: "थारू जनजातिको समृद्ध सांस्कृतिक सम्पदा अन्वेषण गर्नुहोस् — नेपालको तराई क्षेत्रका आदिवासी। तिनीहरूको परम्परागत नृत्य, खानपान, कला र आतिथ्य पत्ता लगाउनुहोस्।",
    },
    content: {
      en: `## Tharu Culture — The Soul of Far-Western Nepal

The Tharu people are the indigenous inhabitants of the Terai (lowland plains) of Nepal. In the far-western region around Kailali and Bardiya, Tharu culture remains vibrant and authentic.

### Who Are the Tharu?

The Tharu are one of Nepal's largest indigenous groups, with a unique culture distinct from both the hill communities and Indian plains cultures. They have inhabited the Terai for centuries, developing immunity to malaria that allowed them to thrive in the lowland forests.

### Traditional Tharu Houses

Tharu houses are architectural marvels — built entirely from natural materials like mud, bamboo, and thatch. The walls are decorated with intricate geometric and floral designs using natural pigments. Many villages near Chisapani still maintain these traditional homes.

### Tharu Dances

**Stick Dance (Lathi Nach):** The most famous Tharu dance — men form a circle and rhythmically strike bamboo sticks together while dancing. It's energetic, synchronized, and mesmerizing.

**Peacock Dance (Mayur Nach):** Dancers imitate the movements of peacocks, wearing colorful costumes.

**Jhumra Dance:** A group dance performed during festivals and celebrations.

### Tharu Cuisine

Tharu food is distinct and delicious:

- **Dhikri:** Steamed rice bread — a staple Tharu dish
- **Ghonghi:** Cooked river snails — a local delicacy
- **Fish Curry:** Fresh river fish from the Karnali prepared with local spices
- **Sidhara:** Fermented fish preparation
- **Local Rice Wine:** Traditional homemade beverage

### Tharu Festivals

**Maghi:** The Tharu New Year (January) — the biggest festival with feasts, dances, and community gatherings.

**Atwari:** Traditional harvest festival with dancing and singing.

### Where to Experience Tharu Culture

The villages around Chisapani and the Bardiya region are ideal for cultural immersion. Many local guides offer village walks and cultural programs. Stay at [Karnali View Lodge](/rooms) in Chisapani as your base and explore the local Tharu villages on foot.

### Responsible Tourism

When visiting Tharu communities, respect their traditions, ask permission before photographing, and consider purchasing local handicrafts directly from artisans to support the community.`,
      ne: `## थारू संस्कृति — सुदूरपश्चिम नेपालको आत्मा

थारू जनजाति नेपालको तराई (मधेस) का आदिवासी बासिन्दा हुन्। कैलाली र बर्दिया वरपरको सुदूरपश्चिम क्षेत्रमा थारू संस्कृति जीवन्त र प्रामाणिक रहेको छ।

### थारू को हुन्?

थारू नेपालको सबैभन्दा ठूलो आदिवासी समूहमध्ये एक हुन्, पहाडी समुदाय र भारतीय मैदानी संस्कृति दुवैभन्दा फरक अनौठो संस्कृतिसहित।

### परम्परागत थारू घर

थारू घरहरू वास्तुकला चमत्कार हुन् — माटो, बाँस र खरबाट बनेका। भित्ताहरू प्राकृतिक रंगहरू प्रयोग गरेर जटिल ज्यामितीय र फूलका डिजाइनहरूले सजिएका हुन्छन्।

### थारू नृत्य

**लाठी नाच:** सबैभन्दा प्रसिद्ध थारू नृत्य — पुरुषहरू सर्कल बनाउँछन् र बाँसका लाठीहरू तालबद्ध रूपमा ठोक्छन्।

**मयूर नाच:** नर्तकहरूले मयूरको चाल नक्कल गर्छन्।

### थारू खानपान

- **ढिक्री:** भाप दिएको चामलको रोटी
- **घोंगी:** पकाएको नदीका शंखहरू
- **माछा तरकारी:** कर्णालीबाट ताजा नदीको माछा
- **सिदरा:** किण्वित माछा तयारी

### थारू संस्कृति कहाँ अनुभव गर्ने

चिसापानी वरपरका गाउँहरू सांस्कृतिक अनुभवका लागि आदर्श छन्। [कर्णाली व्यू लज](/rooms) मा बसेर स्थानीय थारू गाउँहरू पैदल अन्वेषण गर्नुहोस्।`,
    },
    image: "https://images.unsplash.com/photo-1523538290088-13873b4a67a8?w=1200&h=630&fit=crop&q=80",
    imageAlt: {
      en: "Traditional Tharu village life in the Terai, Nepal",
      ne: "नेपालको तराईमा परम्परागत थारू गाउँको जीवन",
    },
    category: "culture",
    publishedAt: "2026-10-20",
    readingTime: 6,
  },
  {
    slug: "best-time-to-visit-kailali-nepal",
    title: {
      en: "Best Time to Visit Kailali, Nepal — Season & Weather Guide",
      ne: "नेपालको कैलाली भ्रमणको उत्तम समय — ऋतु र मौसम गाइड",
    },
    excerpt: {
      en: "Month-by-month weather guide for Kailali district — when to visit for wildlife safaris, river activities, comfortable weather, and the best deals on accommodation.",
      ne: "कैलाली जिल्लाको महिना-अनुसार मौसम गाइड — वन्यजन्तु सफारी, नदी गतिविधि, आरामदायी मौसम र आवासमा उत्तम सम्झौताका लागि कहिले जाने।",
    },
    content: {
      en: `## Best Time to Visit Kailali — A Season-by-Season Guide

Kailali district in far-western Nepal has a subtropical climate with distinct seasons. Here's when to plan your visit for the best experience.

### Peak Season: October – March ⭐

**October–November (Autumn)**
The best time to visit. Temperatures are pleasant (20–28°C), skies are clear after the monsoon, and the Karnali River is beautiful. This is also the best time for Bardiya National Park safaris as animals gather near water sources.

**December–January (Winter)**
Days are pleasant and sunny (15–22°C), but mornings and evenings can be cool (5–10°C). Great for sightseeing and safari. Pack warm layers for early morning jungle walks.

**February–March (Late Winter/Early Spring)**
Warming up, vegetation is dry, and wildlife is easier to spot in Bardiya. The Karnali River is at its lowest and calmest — excellent for riverside walks.

### Shoulder Season: April – June

**April–May**
Getting hot (30–38°C) but still a good time to visit. Fewer tourists mean better rates and more personal attention. Good for river activities.

**June**
Pre-monsoon heat peaks. Best avoided unless you love heat. Occasional afternoon thunderstorms provide relief.

### Monsoon Season: July – September

**July–September**
Heavy rainfall. The landscape turns lush green and is stunningly beautiful, but outdoor activities are limited. The Karnali River swells dramatically. Some safari activities may be unavailable.

**Budget tip:** Monsoon season offers the lowest accommodation rates. If you enjoy rain and lush scenery, this can be a unique experience.

### Monthly Temperature Guide

| Month | High (°C) | Low (°C) | Rainfall | Best For |
|-------|-----------|----------|----------|----------|
| Oct | 32 | 18 | Low | Safari, sightseeing |
| Nov | 28 | 12 | Very low | Safari, photography |
| Dec | 23 | 7 | None | Sightseeing, birding |
| Jan | 20 | 5 | None | Safari, culture |
| Feb | 25 | 8 | Very low | Safari, river walks |
| Mar | 32 | 14 | Low | Wildlife, photography |
| Apr | 37 | 20 | Low | River activities |

### What to Pack

- **Oct–Feb:** Light layers, warm jacket for mornings, comfortable walking shoes
- **Mar–May:** Light cotton clothing, sunscreen, hat, water bottle
- **Jun–Sep:** Rain gear, waterproof bag, insect repellent

### Book Your Stay

Plan your visit and book a comfortable room at [Karnali View Lodge](/rooms). We're open year-round. [Contact us](/contact) at +977-986-4618675 for availability and seasonal rates.`,
      ne: `## कैलाली भ्रमणको उत्तम समय — ऋतु-अनुसार गाइड

सुदूरपश्चिम नेपालको कैलाली जिल्लामा उपोष्णकटिबन्धीय जलवायु छ। यहाँ उत्तम अनुभवका लागि कहिले जाने भन्ने जानकारी दिइएको छ।

### शिखर सिजन: अक्टोबर – मार्च ⭐

**अक्टोबर–नोभेम्बर (शरद):** भ्रमणको उत्तम समय। तापक्रम रमाइलो (२०–२८°C), वर्षापछि आकाश स्वच्छ। बर्दिया सफारीका लागि पनि उत्तम।

**डिसेम्बर–जनवरी (जाडो):** दिनहरू रमाइलो र घामिलो (१५–२२°C), तर बिहान र साँझ चिसो। सफारी र दर्शनका लागि उत्कृष्ट।

**फेब्रुअरी–मार्च:** न्यानो हुँदै, वन्यजन्तु सजिलो देखिन्छ। कर्णाली नदी शान्त — नदी किनारमा हिँड्न उत्कृष्ट।

### कन्ध सिजन: अप्रिल – जुन

तातो (३०–३८°C) तर कम पर्यटक = राम्रो दर र व्यक्तिगत ध्यान।

### वर्षा ऋतु: जुलाई – सेप्टेम्बर

भारी वर्षा। हरियो सुन्दर तर बाहिरी गतिविधि सीमित।

### बसाइ बुक गर्नुहोस्

[कर्णाली व्यू लज](/rooms) मा आरामदायी कोठा बुक गर्नुहोस्। +977-986-4618675 मा [सम्पर्क गर्नुहोस्](/contact)।`,
    },
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=630&fit=crop&q=80",
    imageAlt: {
      en: "Scenic mountain and river landscape in Nepal's Terai",
      ne: "नेपालको तराईमा दर्शनीय पहाड र नदीको दृश्य",
    },
    category: "tips",
    publishedAt: "2026-10-15",
    readingTime: 5,
  },
];
