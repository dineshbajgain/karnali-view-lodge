import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Phone, MessageCircle, Users, Ruler, BedDouble } from "lucide-react";
import { generatePageMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";
import { generateHotelRoomJsonLd } from "@/lib/seo";
import {
  SITE_NAME,
  SITE_URL,
  LODGE_PHONE_RAW,
  LODGE_WHATSAPP,
} from "@/lib/constants";
import { rooms, amenityLabels } from "@/../content/rooms";
import { getIcon } from "@/lib/icon-map";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SEOJsonLd } from "@/components/shared/SEOJsonLd";
import type { Locale } from "@/types";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

interface RoomDetailProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: RoomDetailProps): Promise<Metadata> {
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

export default async function RoomDetailPage({ params }: RoomDetailProps) {
  const { locale, slug } = await params;
  const room = rooms.find((r) => r.slug === slug);

  if (!room) notFound();

  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations({ locale, namespace: "rooms" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const whatsappMsg = encodeURIComponent(
    `Hi, I'd like to book the ${room.name.en} at ${SITE_NAME}.`
  );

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
            items={[
              { label: nav("rooms"), href: "/rooms" },
              { label: room.name[loc] },
            ]}
            className="mb-6"
          />

          {/* Image gallery */}
          <div className="mb-10 grid gap-4 md:grid-cols-2">
            {room.images.map((src, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={src}
                    alt={`${room.name[loc]} — ${locale === "en" ? "photo" : "तस्बिर"} ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={i === 0}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-10 lg:grid-cols-3">
            {/* Main content */}
            <div className="lg:col-span-2">
              <h1 className="font-heading text-3xl font-bold text-charcoal sm:text-4xl">
                {room.name[loc]}
              </h1>

              {/* Quick facts */}
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  {t("maxGuests", { count: room.maxOccupancy })}
                </span>
                <span className="flex items-center gap-1.5">
                  <BedDouble className="h-4 w-4" />
                  {room.bedConfig[loc]}
                </span>
                {room.roomSize && (
                  <span className="flex items-center gap-1.5">
                    <Ruler className="h-4 w-4" />
                    {room.roomSize}
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="mt-8">
                <h2 className="mb-3 font-heading text-xl font-semibold text-charcoal">
                  {locale === "en" ? "About This Room" : "यो कोठाको बारेमा"}
                </h2>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {room.description[loc]}
                </p>
              </div>

              {/* Amenities */}
              <div className="mt-8">
                <h2 className="mb-4 font-heading text-xl font-semibold text-charcoal">
                  {locale === "en" ? "Room Amenities" : "कोठा सुविधाहरू"}
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {room.amenities.map((amenityId) => {
                    const amenity = amenityLabels[amenityId];
                    if (!amenity) return null;
                    const Icon = getIcon(amenity.icon);
                    return (
                      <div
                        key={amenityId}
                        className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-river-teal/10">
                          <Icon className="h-4.5 w-4.5 text-river-teal" />
                        </div>
                        <span className="text-sm font-medium text-charcoal">
                          {amenity[loc]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Booking sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 rounded-2xl border border-warm-sand/50 bg-white p-6 shadow-sm">
                <div className="mb-1 text-sm text-muted-foreground">
                  {locale === "en" ? "Starting from" : "सुरु मूल्य"}
                </div>
                <div className="mb-6 flex items-baseline gap-1">
                  <span className="font-heading text-3xl font-bold text-charcoal">
                    NPR {room.price.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground">
                    / {t("perNight")}
                  </span>
                </div>

                <div className="space-y-3">
                  <a
                    href={`tel:${LODGE_PHONE_RAW}`}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-river-teal px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-river-teal-dark"
                  >
                    <Phone className="h-4 w-4" />
                    {locale === "en" ? "Call to Book" : "बुक गर्न कल गर्नुहोस्"}
                  </a>
                  <a
                    href={`https://wa.me/${LODGE_WHATSAPP}?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-green-600 px-4 py-3 text-sm font-semibold text-green-700 transition-colors hover:bg-green-50"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  {locale === "en"
                    ? "Contact us to check availability and confirm your booking."
                    : "उपलब्धता जाँच गर्न र बुकिंग पुष्टि गर्न सम्पर्क गर्नुहोस्।"}
                </p>
              </div>
            </div>
          </div>

          {/* Back to rooms */}
          <div className="mt-12">
            <Link
              href="/rooms"
              className="text-sm font-medium text-river-teal hover:underline"
            >
              ← {locale === "en" ? "Back to All Rooms" : "सबै कोठामा फर्कनुहोस्"}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
