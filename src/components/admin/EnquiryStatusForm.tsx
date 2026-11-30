"use client";

import { useActionState } from "react";
import { updateEnquiryStatusAction } from "@/app/admin/actions";
import { ENQUIRY_STATUSES, ENQUIRY_STATUS_LABELS, IDLE_ACTION_STATE } from "@/lib/constants";
import type { EnquiryStatus } from "@/types";
import { ActionMessage } from "./ActionMessage";
import { adminSecondaryButtonClass } from "./admin-styles";

interface EnquiryStatusFormProps {
  enquiryId: string;
  currentStatus: EnquiryStatus;
}

export function EnquiryStatusForm({ enquiryId, currentStatus }: EnquiryStatusFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateEnquiryStatusAction,
    IDLE_ACTION_STATE
  );

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={enquiryId} />
      <span className="text-xs text-muted-foreground">Mark as</span>
      {ENQUIRY_STATUSES.filter((status) => status !== currentStatus).map((status) => (
        <button
          key={status}
          type="submit"
          name="status"
          value={status}
          disabled={isPending}
          className={adminSecondaryButtonClass}
        >
          {ENQUIRY_STATUS_LABELS[status]}
        </button>
      ))}
      <ActionMessage state={state} className="w-full" />
    </form>
  );
}
