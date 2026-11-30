import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import { facilities } from "@/../content/facilities";
import { getIcon } from "@/lib/icon-map";
import type { Locale, FacilityCategory } from "@/types";

const categoryOrder: FacilityCategory[] = [
  "accommodation",
  "dining",
  "services",
  "property",
];
const categoryLabels: Record<FacilityCategory, { en: string; ne: string }> = {
  accommodation: { en: "Accommodation", ne: "आवास" },
  dining: { en: "Dining", ne: "भोजन" },
  services: { en: "Services", ne: "सेवाहरू" },
  property: { en: "Property", ne: "सम्पत्ति" },
};

export async function generateMetadata({
  params,
}: FacilitiesPageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    title:
      locale === "en"
        ? "Facilities — Wi-Fi, AC, Restaurant, Parking & More"
        : "सुविधाहरू — वाइफाइ, वातानुकूलन, रेस्टुरेन्ट, पार्किङ",
    description:
      locale === "en"
        ? "Free Wi-Fi, air-conditioned rooms, on-site restaurant, free parking, hot shower, room service, and 24-hour front desk at Karnali View Lodge, Chisapani."
        : "कर्णाली व्यू लज, चिसापानीमा नि:शुल्क वाइफाइ, वातानुकूलित कोठा, रेस्टुरेन्ट, नि:शुल्क पार्किङ, तातो शावर, कोठा सेवा र २४ घण्टे फ्रन्ट डेस्क।",
    locale: locale as "en" | "ne",
    path: "/facilities",
  });
}

export const instant = false;

interface FacilitiesPageProps {
  params: Promise<{ locale: string }>;
}

export default async function FacilitiesPage({ params }: FacilitiesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "facilities" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const loc = locale as Locale;

  return (
    <>
      <SEOJsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", href: `/${locale}` },
          { name: nav("facilities"), href: `/${locale}/facilities` },
        ])}
      />

      <section className="bg-soft-cream pt-28 pb-20 md:pb-28">
        <Container>
          <Breadcrumb
            items={[{ label: nav("facilities") }]}
            className="mb-6"
          />
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />

          <div className="space-y-12">
            {categoryOrder.map((category) => {
              const catFacilities = facilities.filter(
                (f) => f.category === category
              );
              if (catFacilities.length === 0) return null;

              return (
                <div key={category}>
                  <h2 className="mb-6 font-heading text-2xl font-semibold text-charcoal">
                    {categoryLabels[category][loc]}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {catFacilities.map((facility) => {
                      const Icon = getIcon(facility.icon);
                      return (
                        <div
                          key={facility.id}
                          className="flex items-start gap-4 rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                        >
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-river-teal/10">
                            <Icon className="h-6 w-6 text-river-teal" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-charcoal">
                              {facility.name[loc]}
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {facility.description[loc]}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
