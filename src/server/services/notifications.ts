import { rooms as roomCatalog } from "@/../content/rooms";
import { nightsBetween } from "@/lib/date-helpers";
import { NOTIFICATION_TIMEOUT_MS, RESEND_API_URL } from "@/server/constants";
import { describeError } from "@/server/errors";
import type { Enquiry, NotificationConfig } from "@/types";

/** Emails the lodge about a new enquiry via Resend. Never throws, so a mail outage can't fail a booking. */
export async function notifyNewEnquiry(
  enquiry: Enquiry,
  config: NotificationConfig | null,
  fetchImpl: typeof fetch = fetch
): Promise<boolean> {
  if (!config) return false;

  try {
    const response = await fetchImpl(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        subject: `New booking enquiry ${enquiry.reference}`,
        text: formatEnquiryEmail(enquiry),
      }),
      signal: AbortSignal.timeout(NOTIFICATION_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error("[notify] Email provider rejected the enquiry notification", {
        reference: enquiry.reference,
        status: response.status,
      });
    }
    return response.ok;
  } catch (error) {
    console.error("[notify] Enquiry notification failed", {
      reference: enquiry.reference,
      ...describeError(error),
    });
    return false;
  }
}

function formatEnquiryEmail(enquiry: Enquiry): string {
  const roomName =
    roomCatalog.find((room) => room.slug === enquiry.roomSlug)?.name.en ?? enquiry.roomSlug;
  const nights = nightsBetween(enquiry.checkIn, enquiry.checkOut);

  return [
    `Reference: ${enquiry.reference}`,
    `Room: ${roomName}`,
    `Dates: ${enquiry.checkIn} to ${enquiry.checkOut} (${nights} night${nights === 1 ? "" : "s"})`,
    `Guests: ${enquiry.guests}`,
    `Name: ${enquiry.guestName}`,
    `Phone: ${enquiry.guestPhone}`,
    enquiry.message ? `Message: ${enquiry.message}` : null,
    "",
    "Open the admin dashboard to confirm or update this enquiry.",
  ]
    .filter((line) => line !== null)
    .join("\n");
}
