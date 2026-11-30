import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Clock, ArrowLeft, Phone, MessageCircle } from "lucide-react";
import { generatePageMetadata, generateBreadcrumbJsonLd, generateArticleJsonLd } from "@/lib/seo";
import { LODGE_PHONE_RAW, LODGE_WHATSAPP, SITE_NAME } from "@/lib/constants";
import { Link } from "@/i18n/routing";
import { blogPosts, categoryLabels } from "@/../content/blog";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import type { Locale } from "@/types";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

interface BlogDetailProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogDetailProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  const loc = locale as Locale;
  return generatePageMetadata({
    title: post.title[loc],
    description: post.excerpt[loc],
    locale: loc,
    path: `/blog/${slug}`,
    images: [post.image],
  });
}

export const instant = false;

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { locale, slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) notFound();

  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations({ locale, namespace: "blog" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const related = blogPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  return (
    <>
      <SEOJsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", href: `/${locale}` },
          { name: nav("blog"), href: `/${locale}/blog` },
          { name: post.title[loc], href: `/${locale}/blog/${slug}` },
        ])}
      />
      <SEOJsonLd data={generateArticleJsonLd(post)} />

      <article className="bg-soft-cream pt-28 pb-20 md:pb-28">
        <Container>
          <Breadcrumb
            items={[
              { label: nav("blog"), href: "/blog" },
              { label: post.title[loc] },
            ]}
            className="mb-6"
          />

          {/* Hero image */}
          <div className="relative mb-10 overflow-hidden rounded-2xl">
            <div className="relative aspect-[21/9]">
              <Image
                src={post.image}
                alt={post.imageAlt[loc]}
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
            </div>
          </div>

          <div className="mx-auto max-w-3xl">
            {/* Meta */}
            <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="rounded-full bg-river-teal/10 px-3 py-1 text-xs font-semibold text-river-teal">
                {categoryLabels[post.category][loc]}
              </span>
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString(
                  locale === "en" ? "en-US" : "ne-NP",
                  { year: "numeric", month: "long", day: "numeric" }
                )}
              </time>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTime} {locale === "en" ? "min read" : "मिनेट पढ्ने"}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-heading text-3xl font-bold text-charcoal sm:text-4xl lg:text-5xl">
              {post.title[loc]}
            </h1>

            {/* Content */}
            <div className="prose-custom mt-10">
              {post.content[loc].split("\n").map((line, i) => {
                const trimmed = line.trim();
                if (!trimmed) return null;

                if (trimmed.startsWith("### ")) {
                  return (
                    <h3
                      key={i}
                      className="mt-8 mb-3 font-heading text-xl font-semibold text-charcoal"
                    >
                      {trimmed.replace("### ", "")}
                    </h3>
                  );
                }
                if (trimmed.startsWith("## ")) {
                  return (
                    <h2
                      key={i}
                      className="mt-10 mb-4 font-heading text-2xl font-bold text-charcoal"
                    >
                      {trimmed.replace("## ", "")}
                    </h2>
                  );
                }
                if (trimmed.startsWith("| ")) {
                  return null;
                }
                if (trimmed.startsWith("- **") || trimmed.startsWith("- ")) {
                  const text = trimmed.replace(/^- /, "");
                  return (
                    <div key={i} className="ml-4 flex gap-2 py-1 text-muted-foreground leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-river-teal" />
                      <span
                        dangerouslySetInnerHTML={{
                          __html: text
                            .replace(
                              /\*\*(.+?)\*\*/g,
                              '<strong class="text-charcoal font-semibold">$1</strong>'
                            )
                            .replace(
                              /\[(.+?)\]\((.+?)\)/g,
                              '<a href="/$1" class="text-river-teal hover:underline">$1</a>'
                            ),
                        }}
                      />
                    </div>
                  );
                }

                return (
                  <p
                    key={i}
                    className="my-3 text-lg leading-relaxed text-muted-foreground"
                    dangerouslySetInnerHTML={{
                      __html: trimmed
                        .replace(
                          /\*\*(.+?)\*\*/g,
                          '<strong class="text-charcoal font-semibold">$1</strong>'
                        )
                        .replace(
                          /\[(.+?)\]\((.+?)\)/g,
                          '<a href="$2" class="text-river-teal hover:underline">$1</a>'
                        ),
                    }}
                  />
                );
              })}
            </div>

            {/* CTA box */}
            <div className="mt-12 rounded-2xl border border-river-teal/20 bg-river-teal/5 p-6 sm:p-8">
              <h3 className="font-heading text-xl font-semibold text-charcoal">
                {locale === "en"
                  ? `Plan Your Stay at ${SITE_NAME}`
                  : `${SITE_NAME} मा आफ्नो बसाइ योजना बनाउनुहोस्`}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {locale === "en"
                  ? "Comfortable AC rooms with Karnali River views, starting from NPR 2,000/night. Book directly — no middlemen, no commission."
                  : "कर्णाली नदीको दृश्यसहित आरामदायी वातानुकूलित कोठा, प्रति रात रु २,०००  देखि। सिधै बुक गर्नुहोस्।"}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`tel:${LODGE_PHONE_RAW}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-river-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-river-teal-dark"
                >
                  <Phone className="h-4 w-4" />
                  {locale === "en" ? "Call to Book" : "कल गर्नुहोस्"}
                </a>
                <a
                  href={`https://wa.me/${LODGE_WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-green-600 px-5 py-2.5 text-sm font-semibold text-green-700 transition-colors hover:bg-green-50"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Related posts */}
            {related.length > 0 && (
              <div className="mt-16">
                <h2 className="mb-6 font-heading text-2xl font-semibold text-charcoal">
                  {locale === "en" ? "Related Articles" : "सम्बन्धित लेखहरू"}
                </h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/blog/${r.slug}`}
                      className="group overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={r.image}
                          alt={r.imageAlt[loc]}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, 50vw"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-heading text-base font-semibold text-charcoal transition-colors group-hover:text-river-teal line-clamp-2">
                          {r.title[loc]}
                        </h3>
                        <span className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {r.readingTime} {locale === "en" ? "min" : "मि"}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Back link */}
            <div className="mt-10">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-sm font-medium text-river-teal hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                {locale === "en" ? "All Articles" : "सबै लेखहरू"}
              </Link>
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}
