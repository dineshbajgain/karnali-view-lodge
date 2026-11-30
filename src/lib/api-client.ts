import { API_BASE_PATH } from "@/lib/constants";
import type {
  ApiFailure,
  ApiResult,
  ApiSuccess,
  EnquiryReceipt,
  EnquiryRequest,
  RoomAvailability,
} from "@/types";

export function submitEnquiry(payload: EnquiryRequest): Promise<ApiResult<EnquiryReceipt>> {
  return requestJson<EnquiryReceipt>(`${API_BASE_PATH}/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

/** Returns null when availability can't be loaded, so the form still works with every date open. */
export async function fetchRoomAvailability(
  roomSlug: string,
  signal?: AbortSignal
): Promise<RoomAvailability | null> {
  const result = await requestJson<RoomAvailability>(
    `${API_BASE_PATH}/rooms/${encodeURIComponent(roomSlug)}/availability`,
    { signal }
  );
  return result.ok ? result.data : null;
}

async function requestJson<T>(url: string, init: RequestInit): Promise<ApiResult<T>> {
  try {
    const response = await fetch(url, init);
    const body = (await response.json()) as Partial<ApiSuccess<T> & ApiFailure>;
    if (response.ok && body.data !== undefined) return { ok: true, data: body.data };
    if (body.error) return { ok: false, error: body.error };
  } catch {
    // Network failure, aborted request, or a non-JSON proxy error page.
  }
  return {
    ok: false,
    error: { code: "NETWORK_ERROR", message: "Could not reach the booking service." },
  };
}
