import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchRoomAvailability, submitEnquiry } from "@/lib/api-client";
import { buildEnquiryInput } from "../helpers/fixtures";

const fetchMock = vi.fn<typeof fetch>();
vi.stubGlobal("fetch", fetchMock);

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

afterEach(() => fetchMock.mockReset());

describe("submitEnquiry", () => {
  it("posts JSON and returns the receipt", async () => {
    const receipt = { reference: "KV-7HQ2MX", nights: 2, totalPrice: 7000, currency: "NPR" };
    fetchMock.mockResolvedValue(jsonResponse({ data: receipt }, 201));

    const result = await submitEnquiry(buildEnquiryInput());

    expect(result).toEqual({ ok: true, data: receipt });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/v1/enquiries");
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toMatchObject({ roomSlug: "deluxe-river-view" });
  });

  it("returns API errors as-is", async () => {
    const error = { code: "UNAVAILABLE", message: "Full", unavailableDates: ["2026-12-10"] };
    fetchMock.mockResolvedValue(jsonResponse({ error }, 409));

    expect(await submitEnquiry(buildEnquiryInput())).toEqual({ ok: false, error });
  });

  it("reports network failures and non-JSON responses as NETWORK_ERROR", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("Failed to fetch"));
    fetchMock.mockResolvedValueOnce(new Response("<html>502 Bad Gateway</html>", { status: 502 }));
    fetchMock.mockResolvedValueOnce(jsonResponse({ unexpected: true }));

    for (let attempt = 0; attempt < 3; attempt += 1) {
      const result = await submitEnquiry(buildEnquiryInput());
      expect(result.ok).toBe(false);
      if (!result.ok) expect(result.error.code).toBe("NETWORK_ERROR");
    }
  });
});

describe("fetchRoomAvailability", () => {
  it("returns availability data", async () => {
    const data = {
      roomSlug: "deluxe-river-view",
      start: "2026-12-01",
      end: "2027-05-30",
      totalUnits: 1,
      unavailableDates: ["2026-12-24"],
    };
    fetchMock.mockResolvedValue(jsonResponse({ data }));
    const controller = new AbortController();

    expect(await fetchRoomAvailability("deluxe-river-view", controller.signal)).toEqual(data);
    expect(fetchMock).toHaveBeenCalledWith("/api/v1/rooms/deluxe-river-view/availability", {
      signal: controller.signal,
    });
  });

  it("encodes the slug and returns null on failure", async () => {
    fetchMock.mockResolvedValue(jsonResponse({ error: { code: "ROOM_NOT_FOUND", message: "x" } }, 404));

    expect(await fetchRoomAvailability("a/b")).toBeNull();
    expect(fetchMock.mock.calls[0][0]).toBe("/api/v1/rooms/a%2Fb/availability");
  });
});
