"use client";

import { useCallback, useState } from "react";
import { submitEnquiry } from "@/lib/api-client";
import { toEnquiryOutcome } from "@/lib/booking-helpers";
import type { EnquiryOutcome, EnquiryRequest } from "@/types";

export function useEnquirySubmission() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<EnquiryOutcome | null>(null);
  const [reference, setReference] = useState<string>();

  const submit = useCallback(async (payload: EnquiryRequest): Promise<EnquiryOutcome> => {
    setIsSubmitting(true);
    const result = await submitEnquiry(payload);
    const nextOutcome = toEnquiryOutcome(result);
    setReference(result.ok ? result.data.reference : undefined);
    setOutcome(nextOutcome);
    setIsSubmitting(false);
    return nextOutcome;
  }, []);

  return { submit, isSubmitting, outcome, reference };
}
