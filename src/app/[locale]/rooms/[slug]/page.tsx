import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import {
  generatePageMetadata,
  generateBreadcrumbJsonLd,
  generateHotelRoomJsonLd,
} from "@/lib/seo";
import { SITE_NAME } from "@/lib/constants";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import { RoomDetail } from "@/components/rooms/RoomDetail";
import { rooms } from "@/../content/rooms";
import type { Locale } from "@/types";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

interface RoomPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return {};

  const loc = locale as Locale;
  return generatePageMetadata({
    title:
      locale === "en"
        ? `${room.name.en} — NPR ${room.price.toLocaleString()}/Night | ${SITE_NAME}`
        : `${room.name.ne} — रु ${room.price.toLocaleString()}/रात | ${SITE_NAME}`,
    description: room.description[loc],
    locale: loc,
    path: `/rooms/${slug}`,
    images: [room.images[0]],
  });
}

export const instant = false;

export default async function RoomPage({ params }: RoomPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const room = rooms.find((r) => r.slug === slug);
  if (!room) notFound();

  const loc = locale as Locale;
  const nav = await getTranslations({ locale, namespace: "nav" });

  return (
    <>
      <SEOJsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", href: `/${locale}` },
          { name: nav("rooms"), href: `/${locale}/rooms` },
          { name: room.name[loc], href: `/${locale}/rooms/${slug}` },
        ])}
      />
      <SEOJsonLd data={generateHotelRoomJsonLd(room)} />

      <section className="bg-soft-cream pt-28 pb-20 md:pb-28">
        <Container>
          <Breadcrumb
            items={[{ label: nav("rooms"), href: "/rooms" }, { label: room.name[loc] }]}
            className="mb-6"
          />

          <h1 className="mb-8 font-heading text-3xl font-semibold text-charcoal sm:text-4xl">
            {room.name[loc]}
          </h1>

          <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-warm-sand/50" />}>
            <RoomDetail room={room} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
