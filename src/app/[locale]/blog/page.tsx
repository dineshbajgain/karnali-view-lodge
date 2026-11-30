import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    title: locale === "en" ? "Travel Guide" : "यात्रा गाइड",
    description:
      locale === "en"
        ? "Travel guides and local tips for Chisapani, Kailali and far-western Nepal — explore nearby attractions and plan your visit."
        : "चिसापानी, कैलाली र सुदूरपश्चिम नेपालका लागि यात्रा गाइड र स्थानीय सुझावहरू।",
    locale: locale as "en" | "ne",
    path: "/blog",
  });
}
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const instant = false;

interface BlogPageProps {
  params: Promise<{ locale: string }>;
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "blog" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  return (
    <section className="bg-soft-cream pt-28 pb-20 md:pb-28">
      <Container>
        <Breadcrumb items={[{ label: nav("blog") }]} className="mb-6" />
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-10 text-center shadow-sm">
          <p className="text-muted-foreground">{t("noPosts")}</p>
        </div>
      </Container>
    </section>
  );
}
