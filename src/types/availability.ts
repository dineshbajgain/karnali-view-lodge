import type { roomBlocks, rooms } from "@/server/db/schema";

export type RoomInventory = typeof rooms.$inferSelect;

export type RoomBlock = typeof roomBlocks.$inferSelect;

/** A half-open date range: `start` is the first night, `end` is the check-out day. */
export interface DateRange {
  start: string;
  end: string;
}

export interface Occupancy extends DateRange {
  units: number;
}

export interface CapacityCheck extends DateRange {
  roomSlug: string;
  totalUnits: number;
  units?: number;
  excludeEnquiryId?: string;
}

export type OccupancyQuery = Omit<CapacityCheck, "totalUnits" | "units">;

export interface RoomAvailability extends DateRange {
  roomSlug: string;
  totalUnits: number;
  unavailableDates: string[];
}

export interface RoomBlockInput {
  roomSlug: string;
  startDate: string;
  endDate: string;
  units: number;
  reason?: string;
}

export interface RoomInventoryUpdate {
  slug: string;
  totalUnits: number;
  isActive: boolean;
}
