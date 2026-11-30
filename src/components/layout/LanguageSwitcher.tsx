"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  isScrolled: boolean;
  isHome: boolean;
}

export function LanguageSwitcher({ isScrolled, isHome }: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const targetLocale = locale === "en" ? "ne" : "en";
  const label = locale === "en" ? "नेपाली" : "English";

  const textColor = isScrolled || !isHome ? "text-charcoal" : "text-white";

  function handleSwitch() {
    router.replace(pathname, { locale: targetLocale });
  }

  return (
    <button
      onClick={handleSwitch}
      className={cn(
        "flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        textColor,
        "hover:text-river-teal"
      )}
      aria-label={`Switch to ${label}`}
    >
      <Globe className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}
