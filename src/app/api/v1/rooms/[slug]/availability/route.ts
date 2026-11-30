import type { NextRequest } from "next/server";
import { LODGE_TIME_ZONE } from "@/lib/constants";
import { todayInTimeZone } from "@/lib/date-helpers";
import { getDb } from "@/server/db/client";
import {
  getClientIp,
  handleRouteError,
  jsonData,
  rateLimitedResponse,
} from "@/server/http";
import { availabilityRateLimiter } from "@/server/rate-limit";
import { getRoomAvailability } from "@/server/services/availability";
import { parseAvailabilityRange } from "@/server/validation/dates";

interface AvailabilityRouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(request: NextRequest, { params }: AvailabilityRouteContext) {
  const rateLimit = availabilityRateLimiter.check(getClientIp(request.headers));
  if (!rateLimit.allowed) return rateLimitedResponse(rateLimit.retryAfterSeconds);

  try {
    const { slug } = await params;
    const range = parseAvailabilityRange(
      request.nextUrl.searchParams,
      todayInTimeZone(LODGE_TIME_ZONE)
    );
    const availability = await getRoomAvailability(getDb(), slug, range);
    return jsonData(availability, {
      headers: { "Cache-Control": "private, max-age=60" },
    });
  } catch (error) {
    return handleRouteError(error, "Room availability");
  }
}
