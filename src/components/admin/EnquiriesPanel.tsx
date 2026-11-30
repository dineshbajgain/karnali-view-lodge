import { Inbox } from "lucide-react";
import { firstSearchParam } from "@/lib/admin-helpers";
import { requireAdmin } from "@/server/auth/session";
import { getDb } from "@/server/db/client";
import { countEnquiriesByStatus, listEnquiries } from "@/server/services/enquiries";
import { enquiryFiltersSchema } from "@/server/validation/admin";
import { EnquiryCard } from "./EnquiryCard";
import { EnquiryFiltersBar } from "./EnquiryFiltersBar";
import { adminCardClass } from "./admin-styles";

interface EnquiriesPanelProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function EnquiriesPanel({ searchParams }: EnquiriesPanelProps) {
  await requireAdmin();

  const params = await searchParams;
  const filters = enquiryFiltersSchema.parse({
    status: firstSearchParam(params.status),
    query: firstSearchParam(params.q),
  });
  const db = getDb();
  const [counts, enquiryList] = await Promise.all([
    countEnquiriesByStatus(db),
    listEnquiries(db, filters),
  ]);

  return (
    <>
      <EnquiryFiltersBar counts={counts} activeStatus={filters.status} query={filters.query} />
      {enquiryList.length === 0 ? (
        <div className={`${adminCardClass} flex flex-col items-center py-12 text-center`}>
          <Inbox className="h-8 w-8 text-muted-foreground" />
          <p className="mt-3 font-medium text-charcoal">No enquiries here yet</p>
          <p className="text-sm text-muted-foreground">
            New requests from the room pages will show up in this list.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiryList.map((enquiry) => (
            <EnquiryCard key={enquiry.id} enquiry={enquiry} />
          ))}
        </div>
      )}
    </>
  );
}
