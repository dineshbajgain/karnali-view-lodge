import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Home } from "lucide-react";
import { Container } from "@/components/shared/Container";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="flex min-h-[60vh] items-center bg-soft-cream">
      <Container className="text-center">
        <p className="text-8xl font-bold text-river-teal/20">404</p>
        <h1 className="mt-4 font-heading text-3xl font-semibold text-charcoal">
          {t("title")}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          {t("description")}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-river-teal px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-river-teal-dark"
        >
          <Home className="h-4 w-4" />
          {t("goHome")}
        </Link>
      </Container>
    </section>
  );
}
