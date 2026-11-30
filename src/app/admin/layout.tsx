import type { ReactNode } from "react";
import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";
import { dmSans, playfair } from "@/lib/fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: { default: `Admin | ${SITE_NAME}`, template: `%s | Admin · ${SITE_NAME}` },
  robots: { index: false, follow: false },
};

export const instant = false;

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full bg-soft-cream text-charcoal">{children}</body>
    </html>
  );
}
