import { ADMIN_NAV_LINKS } from "@/lib/constants";
import type { EnquiryStatus } from "@/types";

export function firstSearchParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function buildEnquiryFilterHref(status?: EnquiryStatus, query?: string): string {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (query) params.set("q", query);
  const search = params.toString();
  const basePath = ADMIN_NAV_LINKS[0].href;
  return search ? `${basePath}?${search}` : basePath;
}
