import { ENQUIRY_STATUS_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { EnquiryStatus } from "@/types";
import { ENQUIRY_STATUS_STYLES } from "./admin-styles";

interface StatusBadgeProps {
  status: EnquiryStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
        ENQUIRY_STATUS_STYLES[status]
      )}
    >
      {ENQUIRY_STATUS_LABELS[status]}
    </span>
  );
}
