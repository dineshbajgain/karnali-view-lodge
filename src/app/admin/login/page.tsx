import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { RedirectIfSignedIn } from "@/components/admin/RedirectIfSignedIn";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm rounded-2xl border border-warm-sand/60 bg-white p-8 shadow-sm">
        <p className="font-heading text-2xl font-semibold text-charcoal">{SITE_NAME}</p>
        <h1 className="mt-1 text-sm text-muted-foreground">Sign in to manage bookings</h1>
        <Suspense fallback={null}>
          <RedirectIfSignedIn />
        </Suspense>
        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
