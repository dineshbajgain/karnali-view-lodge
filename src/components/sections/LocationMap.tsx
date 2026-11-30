"use client";

import { useTranslations } from "next-intl";
import { MapPin, Phone, Navigation } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { LODGE_PHONE, LODGE_PHONE_RAW, LODGE_ADDRESS, LODGE_COORDINATES } from "@/lib/constants";

export function LocationMap() {
  const t = useTranslations("location");

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${LODGE_COORDINATES.lng - 0.01}%2C${LODGE_COORDINATES.lat - 0.01}%2C${LODGE_COORDINATES.lng + 0.01}%2C${LODGE_COORDINATES.lat + 0.01}&layer=mapnik&marker=${LODGE_COORDINATES.lat}%2C${LODGE_COORDINATES.lng}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${LODGE_COORDINATES.lat},${LODGE_COORDINATES.lng}`;

  return (
    <section className="bg-soft-cream py-20 md:py-28">
      <Container>
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <AnimatedSection>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-warm-sand/50 shadow-sm">
              <iframe
                title="Karnali View Lodge Location"
                src={mapUrl}
                width="100%"
                height="400"
                className="border-0"
                loading="lazy"
                allowFullScreen
              />
            </div>

            {/* Contact Details */}
            <div className="flex flex-col justify-center space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-river-teal/10">
                  <MapPin className="h-5 w-5 text-river-teal" />
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal">{t("address")}</h3>
                  <p className="mt-1 text-muted-foreground">{LODGE_ADDRESS.en}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-river-teal/10">
                  <Phone className="h-5 w-5 text-river-teal" />
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal">{t("phone")}</h3>
                  <a
                    href={`tel:${LODGE_PHONE_RAW}`}
                    className="mt-1 text-river-teal hover:underline"
                  >
                    {LODGE_PHONE}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-river-teal/10">
                  <Navigation className="h-5 w-5 text-river-teal" />
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal">{t("directions")}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t("fromAirport")}
                  </p>
                </div>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-lg bg-river-teal px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-river-teal-dark hover:shadow-md"
              >
                <Navigation className="h-4 w-4" />
                {t("getDirections")}
              </a>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
