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
    default: `${SITE_NAME} | Premium Lodge in Chisapani, Kailali`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Experience breathtaking Karnali River views, comfortable AC rooms, and traditional Nepali hospitality at Karnali View Lodge in Chisapani, Kailali.",
  keywords: [
    "Karnali View Lodge",
    "lodge in Chisapani",
    "hotel Kailali",
    "Karnali River view",
    "accommodation near Bardiya National Park",
    "Chisapani hotel",
    "Nepal lodge",
  ],
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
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
