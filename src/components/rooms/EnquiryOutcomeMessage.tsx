"use client";

import { useTranslations } from "next-intl";
import type { EnquiryOutcome } from "@/types";

interface EnquiryOutcomeMessageProps {
  outcome: EnquiryOutcome | null;
}

export function EnquiryOutcomeMessage({ outcome }: EnquiryOutcomeMessageProps) {
  const t = useTranslations("rooms");
  const className = "rounded-lg bg-red-50 p-3 text-sm text-red-700";

  if (outcome === "unavailable") {
    return (
      <p role="alert" className={className}>
        {t("errorUnavailable")}
      </p>
    );
  }
  if (outcome === "invalid") {
    return (
      <p role="alert" className={className}>
        {t("errorInvalid")}
      </p>
    );
  }
  return null;
}
