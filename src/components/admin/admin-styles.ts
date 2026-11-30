import type { EnquiryStatus } from "@/types";

export const adminInputClass =
  "w-full rounded-lg border border-warm-sand bg-white px-3 py-2 text-sm text-charcoal outline-none transition-colors focus:border-river-teal focus:ring-2 focus:ring-river-teal/20";

export const adminLabelClass = "mb-1.5 block text-sm font-medium text-charcoal";

export const adminPrimaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-river-teal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-river-teal-dark disabled:cursor-not-allowed disabled:opacity-50";

export const adminSecondaryButtonClass =
  "inline-flex items-center justify-center gap-1.5 rounded-lg border border-warm-sand bg-white px-3 py-1.5 text-sm font-medium text-charcoal transition-colors hover:border-river-teal hover:text-river-teal disabled:cursor-not-allowed disabled:opacity-50";

export const adminCardClass = "rounded-2xl border border-warm-sand/60 bg-white p-5 shadow-sm";

export const ENQUIRY_STATUS_STYLES: Record<EnquiryStatus, string> = {
  new: "bg-amber-100 text-amber-800",
  contacted: "bg-sky-100 text-sky-800",
  confirmed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-stone-200 text-stone-600",
};
