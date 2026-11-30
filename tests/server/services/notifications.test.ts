import { afterEach, describe, expect, it, vi, type Mock } from "vitest";
import { RESEND_API_URL } from "@/server/constants";
import { notifyNewEnquiry } from "@/server/services/notifications";
import type { Enquiry } from "@/types";

const enquiry: Enquiry = {
  id: "6f1c1d5e-0c39-4d47-9f3e-1d2b3c4d5e6f",
  reference: "KV-7HQ2MX",
  roomSlug: "deluxe-river-view",
  checkIn: "2026-12-10",
  checkOut: "2026-12-11",
  guests: 2,
  guestName: "Sita Sharma",
  guestPhone: "+9779801234567",
  message: "Arriving late",
  locale: "en",
  nightlyRate: 3500,
  currency: "NPR",
  status: "new",
  createdAt: new Date("2026-12-01T06:00:00Z"),
  updatedAt: new Date("2026-12-01T06:00:00Z"),
};

const config = {
  apiKey: "re_test_secret_key",
  from: "Karnali View Lodge <bookings@example.com>",
  to: "owner@example.com",
};

afterEach(() => vi.restoreAllMocks());

function sentEmail(fetchImpl: Mock<typeof fetch>) {
  const [url, init] = fetchImpl.mock.calls[0];
  return { url, init, body: JSON.parse(String(init?.body)) };
}

describe("notifyNewEnquiry", () => {
  it("does nothing when email isn't configured", async () => {
    const fetchImpl = vi.fn<typeof fetch>();

    expect(await notifyNewEnquiry(enquiry, null, fetchImpl)).toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("emails the lodge the enquiry details", async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(new Response("{}", { status: 200 }));

    expect(await notifyNewEnquiry(enquiry, config, fetchImpl)).toBe(true);

    const { url, init, body } = sentEmail(fetchImpl);
    expect(url).toBe(RESEND_API_URL);
    expect(new Headers(init?.headers).get("Authorization")).toBe(`Bearer ${config.apiKey}`);
    expect(body).toMatchObject({
      from: config.from,
      to: [config.to],
      subject: "New booking enquiry KV-7HQ2MX",
    });
    expect(body.text).toContain("Room: Deluxe River View");
    expect(body.text).toContain("(1 night)");
    expect(body.text).toContain("Message: Arriving late");
  });

  it("handles unknown rooms, multi-night stays and missing messages", async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(new Response("{}", { status: 200 }));
    const other = { ...enquiry, roomSlug: "garden-suite", checkOut: "2026-12-13", message: null };

    await notifyNewEnquiry(other, config, fetchImpl);

    const { body } = sentEmail(fetchImpl);
    expect(body.text).toContain("Room: garden-suite");
    expect(body.text).toContain("(3 nights)");
    expect(body.text).not.toContain("Message:");
  });

  it("logs only the reference and status when the provider rejects the email", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(new Response("{}", { status: 422 }));

    expect(await notifyNewEnquiry(enquiry, config, fetchImpl)).toBe(false);
    expect(log).toHaveBeenCalledWith(expect.any(String), { reference: "KV-7HQ2MX", status: 422 });
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/re_test_secret_key|9779801234567|Sita/);
  });

  it("never throws when the request fails", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const fetchImpl = vi.fn<typeof fetch>().mockRejectedValue(new Error("socket hang up"));

    expect(await notifyNewEnquiry(enquiry, config, fetchImpl)).toBe(false);
    expect(log).toHaveBeenCalledWith(expect.any(String), { reference: "KV-7HQ2MX", name: "Error" });
  });
});
