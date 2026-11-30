import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { DM_Sans, Playfair_Display, Noto_Sans_Devanagari } from "next/font/google";
import { routing } from "@/i18n/routing";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@/components/shared/Analytics";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Best Hotel in Chisapani, Kailali`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Book river-view AC rooms at Karnali View Lodge, Chisapani, Kailali. Stunning Karnali River views, free Wi-Fi, restaurant, near Bardiya National Park. From NPR 2,000/night.",
  keywords: [
    "Karnali View Lodge",
    "hotel in Chisapani",
    "hotel in Kailali",
    "lodge in Chisapani",
    "Chisapani hotel",
    "Kailali hotel",
    "Karnali River view hotel",
    "accommodation near Bardiya National Park",
    "Nepal lodge",
    "budget hotel Kailali",
    "river view lodge Nepal",
    "Chisapani Kailali accommodation",
    "hotel near Karnali bridge",
    "far west Nepal hotel",
    "Sudurpashchim hotel",
  ],
  robots: { index: true, follow: true },
};

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${dmSans.variable} ${playfair.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-soft-cream text-charcoal">
        <NextIntlClientProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Analytics cfToken={process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
