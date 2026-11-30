import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { logoutAction } from "@/app/admin/actions";
import { SITE_NAME } from "@/lib/constants";
import { AdminNav } from "./AdminNav";
import { adminSecondaryButtonClass } from "./admin-styles";

export function AdminHeader() {
  return (
    <header className="border-b border-warm-sand/60 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/admin" className="font-heading text-lg font-semibold text-charcoal">
            {SITE_NAME}
            <span className="ml-2 font-sans text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Admin
            </span>
          </Link>
          <AdminNav />
        </div>
        <div className="flex items-center gap-2">
          <Link href="/" className={adminSecondaryButtonClass}>
            <ExternalLink className="h-4 w-4" />
            View site
          </Link>
          <form action={logoutAction}>
            <button type="submit" className={adminSecondaryButtonClass}>
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
