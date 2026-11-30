import { describe, expect, it } from "vitest";
import { buildEnquiryFilterHref, firstSearchParam } from "@/lib/admin-helpers";

describe("admin helpers", () => {
  it("reads the first value of a search param", () => {
    expect(firstSearchParam("new")).toBe("new");
    expect(firstSearchParam(["new", "confirmed"])).toBe("new");
    expect(firstSearchParam(undefined)).toBeUndefined();
  });

  it("builds enquiry filter links", () => {
    expect(buildEnquiryFilterHref()).toBe("/admin");
    expect(buildEnquiryFilterHref("new")).toBe("/admin?status=new");
    expect(buildEnquiryFilterHref("confirmed", "KV-7H")).toBe("/admin?status=confirmed&q=KV-7H");
    expect(buildEnquiryFilterHref(undefined, "Sita")).toBe("/admin?q=Sita");
  });
});
