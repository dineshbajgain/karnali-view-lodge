import { and, eq, gt, lt, ne } from "drizzle-orm";
import { eachNight } from "@/lib/date-helpers";
import { enquiries, roomBlocks, rooms } from "@/server/db/schema";
import { AppError } from "@/server/errors";
import type {
  CapacityCheck,
  Database,
  DateRange,
  LockOptions,
  Occupancy,
  OccupancyQuery,
  RoomAvailability,
  RoomInventory,
} from "@/types";

/** Nights in `range` where adding `requestedUnits` would exceed the room type's unit count. */
export function findFullyBookedNights(
  range: DateRange,
  occupancies: readonly Occupancy[],
  totalUnits: number,
  requestedUnits = 1
): string[] {
  return eachNight(range.start, range.end).filter(
    (night) => unitsInUse(occupancies, night) + requestedUnits > totalUnits
  );
}

export async function getRoomInventory(
  db: Database,
  slug: string,
  { forUpdate = false }: LockOptions = {}
): Promise<RoomInventory | null> {
  const query = db.select().from(rooms).where(eq(rooms.slug, slug)).limit(1);
  const [room] = forUpdate ? await query.for("update") : await query;
  return room ?? null;
}

export async function requireRoomInventory(
  db: Database,
  slug: string,
  options?: LockOptions
): Promise<RoomInventory> {
  const room = await getRoomInventory(db, slug, options);
  if (!room) throw new AppError("ROOM_NOT_FOUND", "We couldn't find that room.");
  return room;
}

export async function assertCapacity(db: Database, check: CapacityCheck): Promise<void> {
  const occupancies = await loadOccupancies(db, check);
  const fullyBooked = findFullyBookedNights(
    check,
    occupancies,
    check.totalUnits,
    check.units ?? 1
  );
  if (fullyBooked.length > 0) {
    throw new AppError(
      "UNAVAILABLE",
      "Sorry, this room is fully booked for some of the selected nights.",
      { unavailableDates: fullyBooked }
    );
  }
}

export async function getRoomAvailability(
  db: Database,
  roomSlug: string,
  range: DateRange
): Promise<RoomAvailability> {
  const room = await requireRoomInventory(db, roomSlug);
  const totalUnits = room.isActive ? room.totalUnits : 0;
  const occupancies = await loadOccupancies(db, { roomSlug, ...range });
  return {
    roomSlug,
    ...range,
    totalUnits,
    unavailableDates: findFullyBookedNights(range, occupancies, totalUnits),
  };
}

/** Only confirmed enquiries and manual blocks hold inventory; unconfirmed enquiries never block dates. */
async function loadOccupancies(db: Database, query: OccupancyQuery): Promise<Occupancy[]> {
  const bookings = await db
    .select({ start: enquiries.checkIn, end: enquiries.checkOut })
    .from(enquiries)
    .where(
      and(
        eq(enquiries.roomSlug, query.roomSlug),
        eq(enquiries.status, "confirmed"),
        lt(enquiries.checkIn, query.end),
        gt(enquiries.checkOut, query.start),
        query.excludeEnquiryId ? ne(enquiries.id, query.excludeEnquiryId) : undefined
      )
    );

  const blocks = await db
    .select({ start: roomBlocks.startDate, end: roomBlocks.endDate, units: roomBlocks.units })
    .from(roomBlocks)
    .where(
      and(
        eq(roomBlocks.roomSlug, query.roomSlug),
        lt(roomBlocks.startDate, query.end),
        gt(roomBlocks.endDate, query.start)
      )
    );

  return [...bookings.map((booking) => ({ ...booking, units: 1 })), ...blocks];
}

function unitsInUse(occupancies: readonly Occupancy[], night: string): number {
  return occupancies.reduce(
    (sum, occupancy) =>
      occupancy.start <= night && night < occupancy.end ? sum + occupancy.units : sum,
    0
  );
}
