"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchRoomAvailability } from "@/lib/api-client";

export function useRoomAvailability(roomSlug: string) {
  const [unavailableDates, setUnavailableDates] = useState<string[]>([]);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchRoomAvailability(roomSlug, controller.signal).then((availability) => {
      if (availability && !controller.signal.aborted) {
        setUnavailableDates(availability.unavailableDates);
      }
    });
    return () => controller.abort();
  }, [roomSlug, version]);

  const refresh = useCallback(() => setVersion((current) => current + 1), []);

  return { unavailableDates, refresh };
}
