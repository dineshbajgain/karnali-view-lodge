import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminPageHeading, AdminPanelSkeleton } from "@/components/admin/AdminPageHeading";
import { EnquiriesPanel } from "@/components/admin/EnquiriesPanel";

export const metadata: Metadata = {
  title: "Enquiries",
};

interface EnquiriesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default function EnquiriesPage({ searchParams }: EnquiriesPageProps) {
  return (
    <>
      <AdminPageHeading
        title="Booking enquiries"
        description="Requests sent from the room pages. Confirming an enquiry holds the room for those nights."
      />
      <Suspense fallback={<AdminPanelSkeleton />}>
        <EnquiriesPanel searchParams={searchParams} />
      </Suspense>
    </>
  );
}
