import Link from "next/link";
import { Search } from "lucide-react";
import { buildEnquiryFilterHref } from "@/lib/admin-helpers";
import { ENQUIRY_STATUSES, ENQUIRY_STATUS_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { EnquiryStatus, EnquiryStatusCounts } from "@/types";
import { adminInputClass, adminPrimaryButtonClass } from "./admin-styles";

interface EnquiryFiltersBarProps {
  counts: EnquiryStatusCounts;
  activeStatus?: EnquiryStatus;
  query?: string;
}

export function EnquiryFiltersBar({ counts, activeStatus, query }: EnquiryFiltersBarProps) {
  const total = ENQUIRY_STATUSES.reduce((sum, status) => sum + counts[status], 0);
  const tabs = [
    { status: undefined, label: "All", count: total },
    ...ENQUIRY_STATUSES.map((status) => ({
      status,
      label: ENQUIRY_STATUS_LABELS[status],
      count: counts[status],
    })),
  ];

  return (
    <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = tab.status === activeStatus;
          return (
            <Link
              key={tab.label}
              href={buildEnquiryFilterHref(tab.status, query)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                isActive
                  ? "border-river-teal bg-river-teal text-white"
                  : "border-warm-sand bg-white text-charcoal hover:border-river-teal"
              )}
            >
              {tab.label}
              <span className="ml-1.5 opacity-70">{tab.count}</span>
            </Link>
          );
        })}
      </nav>

      <form role="search" action="/admin" className="flex gap-2">
        {activeStatus && <input type="hidden" name="status" value={activeStatus} />}
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Reference, name or phone"
          aria-label="Search enquiries"
          className={cn(adminInputClass, "sm:w-64")}
        />
        <button type="submit" className={adminPrimaryButtonClass}>
          <Search className="h-4 w-4" />
          <span className="sr-only sm:not-sr-only">Search</span>
        </button>
      </form>
    </div>
  );
}
