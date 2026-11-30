import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";
import { Link } from "@/i18n/routing";
import { Clock, ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import { blogPosts, categoryLabels } from "@/../content/blog";
import type { Locale } from "@/types";

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    title:
      locale === "en"
        ? "Travel Guide — Chisapani, Bardiya & Far-West Nepal"
        : "यात्रा गाइड — चिसापानी, बर्दिया र सुदूरपश्चिम नेपाल",
    description:
      locale === "en"
        ? "Travel guides for Chisapani, Kailali — visit Bardiya National Park, Karnali Bridge, Tharu culture, local attractions, and plan your far-western Nepal trip."
        : "चिसापानी, कैलालीका लागि यात्रा गाइड — बर्दिया राष्ट्रिय निकुञ्ज, कर्णाली पुल, थारू संस्कृति, स्थानीय आकर्षण र सुदूरपश्चिम नेपाल यात्रा योजना।",
    locale: locale as "en" | "ne",
    path: "/blog",
  });
}

export const instant = false;

interface BlogPageProps {
  params: Promise<{ locale: string }>;
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const t = await getTranslations({ locale, namespace: "blog" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <>
      <SEOJsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", href: `/${locale}` },
          { name: nav("blog"), href: `/${locale}/blog` },
        ])}
      />

      <section className="bg-soft-cream pt-28 pb-20 md:pb-28">
        <Container>
          <Breadcrumb items={[{ label: nav("blog") }]} className="mb-6" />
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />

          {/* Featured post */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group mb-12 block overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-lg"
          >
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[16/10] md:aspect-auto">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt[loc]}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-10">
                <span className="mb-3 inline-block w-fit rounded-full bg-river-teal/10 px-3 py-1 text-xs font-semibold text-river-teal">
                  {categoryLabels[featured.category][loc]}
                </span>
                <h2 className="font-heading text-2xl font-bold text-charcoal transition-colors group-hover:text-river-teal sm:text-3xl">
                  {featured.title[loc]}
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed line-clamp-3">
                  {featured.excerpt[loc]}
                </p>
                <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                  <time dateTime={featured.publishedAt}>
                    {new Date(featured.publishedAt).toLocaleDateString(
                      locale === "en" ? "en-US" : "ne-NP",
                      { year: "numeric", month: "long", day: "numeric" }
                    )}
                  </time>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readingTime} {locale === "en" ? "min read" : "मिनेट"}
                  </span>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-river-teal">
                  {t("readMore")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>

          {/* Blog grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.imageAlt[loc]}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-charcoal backdrop-blur-sm">
                    {categoryLabels[post.category][loc]}
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="font-heading text-lg font-semibold text-charcoal transition-colors group-hover:text-river-teal line-clamp-2">
                    {post.title[loc]}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {post.excerpt[loc]}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <time dateTime={post.publishedAt}>
                      {new Date(post.publishedAt).toLocaleDateString(
                        locale === "en" ? "en-US" : "ne-NP",
                        { year: "numeric", month: "short", day: "numeric" }
                      )}
                    </time>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readingTime} {locale === "en" ? "min" : "मि"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
