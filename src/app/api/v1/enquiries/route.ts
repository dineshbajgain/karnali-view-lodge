import { after } from "next/server";
import { getDb } from "@/server/db/client";
import { getNotificationConfig } from "@/server/env";
import {
  getClientIp,
  handleRouteError,
  jsonData,
  rateLimitedResponse,
  readJsonBody,
} from "@/server/http";
import { enquiryRateLimiter } from "@/server/rate-limit";
import { createEnquiry, toEnquiryReceipt } from "@/server/services/enquiries";
import { notifyNewEnquiry } from "@/server/services/notifications";

export async function POST(request: Request) {
  const rateLimit = enquiryRateLimiter.check(getClientIp(request.headers));
  if (!rateLimit.allowed) return rateLimitedResponse(rateLimit.retryAfterSeconds);

  try {
    const enquiry = await createEnquiry(getDb(), await readJsonBody(request));
    const notificationConfig = getNotificationConfig();
    after(() => notifyNewEnquiry(enquiry, notificationConfig));
    return jsonData(toEnquiryReceipt(enquiry), { status: 201 });
  } catch (error) {
    return handleRouteError(error, "Create enquiry");
  }
}
