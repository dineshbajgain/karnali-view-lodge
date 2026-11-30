import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminPageHeading, AdminPanelSkeleton } from "@/components/admin/AdminPageHeading";
import { AvailabilityPanel } from "@/components/admin/AvailabilityPanel";

export const metadata: Metadata = {
  title: "Availability",
};

export default function AvailabilityPage() {
  return (
    <>
      <AdminPageHeading
        title="Rooms & availability"
        description="Room counts and blocked dates decide which nights guests can request online."
      />
      <Suspense fallback={<AdminPanelSkeleton />}>
        <AvailabilityPanel />
      </Suspense>
    </>
  );
}
