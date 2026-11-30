"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Phone,
  MessageCircle,
  MapPin,
  Navigation,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  LODGE_PHONE,
  LODGE_PHONE_RAW,
  LODGE_WHATSAPP,
  LODGE_FACEBOOK,
  LODGE_ADDRESS,
  LODGE_COORDINATES,
} from "@/lib/constants";

export default function ContactPage() {
  const t = useTranslations("contact");
  const nav = useTranslations("nav");
  const [copied, setCopied] = useState(false);

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${LODGE_COORDINATES.lng - 0.02}%2C${LODGE_COORDINATES.lat - 0.02}%2C${LODGE_COORDINATES.lng + 0.02}%2C${LODGE_COORDINATES.lat + 0.02}&layer=mapnik&marker=${LODGE_COORDINATES.lat}%2C${LODGE_COORDINATES.lng}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${LODGE_COORDINATES.lat},${LODGE_COORDINATES.lng}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(LODGE_ADDRESS.en);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="bg-soft-cream pt-28 pb-20 md:pb-28">
      <Container>
        <Breadcrumb items={[{ label: nav("contact") }]} className="mb-6" />
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact Details */}
          <div className="space-y-6">
            {/* Address */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-river-teal/10">
                  <MapPin className="h-6 w-6 text-river-teal" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-charcoal">{t("address")}</h3>
                  <p className="mt-1 text-muted-foreground">{LODGE_ADDRESS.en}</p>
                  <button
                    onClick={handleCopy}
                    className="mt-2 flex items-center gap-1.5 text-sm text-river-teal transition-colors hover:text-river-teal-dark"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        {t("copied")}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {t("copyAddress")}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-river-teal/10">
                  <Phone className="h-6 w-6 text-river-teal" />
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal">{t("phone")}</h3>
                  <a
                    href={`tel:${LODGE_PHONE_RAW}`}
                    className="mt-1 text-lg font-medium text-river-teal hover:underline"
                  >
                    {LODGE_PHONE}
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/10">
                  <MessageCircle className="h-6 w-6 text-[#25D366]" />
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal">{t("whatsapp")}</h3>
                  <a
                    href={`https://wa.me/${LODGE_WHATSAPP}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 text-lg font-medium text-[#25D366] hover:underline"
                  >
                    {LODGE_PHONE}
                  </a>
                </div>
              </div>
            </div>

            {/* Facebook */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1877F2]/10">
                  <ExternalLink className="h-6 w-6 text-[#1877F2]" />
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal">{t("facebook")}</h3>
                  <a
                    href={LODGE_FACEBOOK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 text-[#1877F2] hover:underline"
                  >
                    @karnaliviewlodge
                  </a>
                </div>
              </div>
            </div>

            {/* Get Directions */}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-river-teal px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-river-teal-dark hover:shadow-md"
            >
              <Navigation className="h-4 w-4" />
              {t("getDirections")}
            </a>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-2xl border border-warm-sand/50 shadow-sm">
            <iframe
              title="Karnali View Lodge Location"
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ minHeight: 500 }}
              className="border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
