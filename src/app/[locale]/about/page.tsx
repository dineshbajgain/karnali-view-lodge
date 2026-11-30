import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    title:
      locale === "en"
        ? "About Us — Our Story & Hospitality in Chisapani"
        : "हाम्रो बारेमा — चिसापानीमा हाम्रो कथा र आतिथ्य",
    description:
      locale === "en"
        ? "Discover the story of Karnali View Lodge in Chisapani, Kailali. Family-run hospitality, Karnali River views, and warm Nepali welcome since day one."
        : "चिसापानी, कैलालीमा कर्णाली व्यू लजको कथा पत्ता लगाउनुहोस्। पारिवारिक आतिथ्य, कर्णाली नदीको दृश्य र पहिलो दिनदेखि न्यानो नेपाली स्वागत।",
    locale: locale as "en" | "ne",
    path: "/about",
  });
}
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Check, ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import { generateBreadcrumbJsonLd } from "@/lib/seo";

export const instant = false;

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "about" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const highlights: string[] = t.raw("highlights.items");

  const breadcrumbs = [{ label: nav("about") }];

  return (
    <>
      <SEOJsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", href: `/${locale}` },
          { name: nav("about"), href: `/${locale}/about` },
        ])}
      />

      <section className="bg-soft-cream pt-28 pb-20 md:pb-28">
        <Container>
          <Breadcrumb items={breadcrumbs} className="mb-6" />

          {/* Hero Banner */}
          <div className="relative mb-16 overflow-hidden rounded-2xl">
            <div className="relative aspect-[21/9]">
              <Image
                src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1400&h=600&fit=crop&q=80"
                alt="Karnali View Lodge exterior"
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                  {t("heroTitle")}
                </h1>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mx-auto max-w-3xl">
            <p className="text-lg leading-relaxed text-muted-foreground">
              {t("intro")}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {t("story")}
            </p>
          </div>

          {/* Philosophy */}
          <div className="mt-16 rounded-2xl bg-white p-8 shadow-sm md:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <h2 className="font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
                  {t("philosophy.title")}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  {t("philosophy.description")}
                </p>
              </div>
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop&q=80"
                  alt="Karnali View Lodge hospitality"
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="mt-16">
            <h2 className="mb-8 font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
              {t("highlights.title")}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl bg-white p-5 shadow-sm"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-river-teal/10">
                    <Check className="h-4 w-4 text-river-teal" />
                  </div>
                  <span className="text-charcoal">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 rounded-lg bg-river-teal px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-river-teal-dark hover:shadow-md"
            >
              {nav("rooms")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
