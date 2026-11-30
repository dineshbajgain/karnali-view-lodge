import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return {};
  const loc = locale as "en" | "ne";
  return generatePageMetadata({
    title: room.name[loc],
    description: room.shortDescription[loc],
    locale: loc,
    path: `/rooms/${slug}`,
    images: room.images.map((img) => `${SITE_URL}${img}`),
  });
}
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import { generateBreadcrumbJsonLd } from "@/lib/seo";
import { RoomDetail } from "@/components/rooms/RoomDetail";
import { rooms } from "@/../content/rooms";
import type { Locale } from "@/types";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export const instant = false;

interface RoomPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export default async function RoomPage({ params }: RoomPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const room = rooms.find((r) => r.slug === slug);
  if (!room) notFound();

  const t = await getTranslations({ locale, namespace: "nav" });

  const breadcrumbs = [
    { label: t("rooms"), href: "/rooms" },
    { label: room.name[locale as Locale] },
  ];

  return (
    <>
      <SEOJsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", href: `/${locale}` },
          { name: t("rooms"), href: `/${locale}/rooms` },
          { name: room.name[locale as Locale], href: `/${locale}/rooms/${slug}` },
        ])}
      />
    <section className="bg-soft-cream pt-28 pb-20 md:pb-28">
      <Container>
        <Breadcrumb items={breadcrumbs} className="mb-6" />

        <h1 className="mb-8 font-heading text-3xl font-semibold text-charcoal sm:text-4xl">
          {room.name[locale as Locale]}
        </h1>

        <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-warm-sand/50" />}>
          <RoomDetail room={room} />
        </Suspense>
      </Container>
    </section>
    </>
  );
}
