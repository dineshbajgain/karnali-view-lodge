import { and, count, desc, eq, ilike, or } from "drizzle-orm";
import { rooms as roomCatalog } from "@/../content/rooms";
import { ENQUIRY_STATUSES, LODGE_TIME_ZONE } from "@/lib/constants";
import { nightsBetween, todayInTimeZone } from "@/lib/date-helpers";
import { ADMIN_LIST_LIMIT, REFERENCE_MAX_ATTEMPTS } from "@/server/constants";
import { enquiries } from "@/server/db/schema";
import { AppError } from "@/server/errors";
import { escapeLikePattern, generateReference } from "@/server/helpers";
import { enquiryStatusUpdateSchema } from "@/server/validation/admin";
import { assertValidStay } from "@/server/validation/dates";
import { enquiryInputSchema } from "@/server/validation/enquiry";
import { parseOrThrow } from "@/server/validation/parse";
import type {
  Database,
  Enquiry,
  EnquiryFilters,
  EnquiryInput,
  EnquiryReceipt,
  EnquiryStatusCounts,
  NewEnquiry,
  Room,
} from "@/types";
import { assertCapacity, requireRoomInventory } from "./availability";

export async function createEnquiry(
  db: Database,
  rawInput: unknown,
  now: Date = new Date()
): Promise<Enquiry> {
  const input = parseOrThrow(enquiryInputSchema, rawInput);
  const room = findBookableRoom(input);
  assertValidStay(input.checkIn, input.checkOut, todayInTimeZone(LODGE_TIME_ZONE, now));

  const inventory = await requireRoomInventory(db, room.slug);
  if (!inventory.isActive) {
    throw new AppError(
      "UNAVAILABLE",
      "This room isn't taking online enquiries right now. Please call us."
    );
  }
  await assertCapacity(db, {
    roomSlug: room.slug,
    start: input.checkIn,
    end: input.checkOut,
    totalUnits: inventory.totalUnits,
  });

  return insertWithUniqueReference(db, {
    roomSlug: room.slug,
    checkIn: input.checkIn,
    checkOut: input.checkOut,
    guests: input.guests,
    guestName: input.guestName,
    guestPhone: input.guestPhone,
    message: input.message ?? null,
    locale: input.locale,
    nightlyRate: room.price,
    currency: room.currency,
  });
}

export function toEnquiryReceipt(enquiry: Enquiry): EnquiryReceipt {
  const nights = nightsBetween(enquiry.checkIn, enquiry.checkOut);
  return {
    reference: enquiry.reference,
    nights,
    totalPrice: nights * enquiry.nightlyRate,
    currency: enquiry.currency,
  };
}

export async function listEnquiries(
  db: Database,
  { status, query, limit = ADMIN_LIST_LIMIT }: EnquiryFilters = {}
): Promise<Enquiry[]> {
  const pattern = query ? `%${escapeLikePattern(query)}%` : undefined;
  return db
    .select()
    .from(enquiries)
    .where(
      and(
        status ? eq(enquiries.status, status) : undefined,
        pattern
          ? or(
              ilike(enquiries.reference, pattern),
              ilike(enquiries.guestName, pattern),
              ilike(enquiries.guestPhone, pattern)
            )
          : undefined
      )
    )
    .orderBy(desc(enquiries.createdAt))
    .limit(limit);
}

export async function countEnquiriesByStatus(db: Database): Promise<EnquiryStatusCounts> {
  const rows = await db
    .select({ status: enquiries.status, total: count() })
    .from(enquiries)
    .groupBy(enquiries.status);

  const counts = Object.fromEntries(
    ENQUIRY_STATUSES.map((status) => [status, 0])
  ) as EnquiryStatusCounts;
  for (const row of rows) counts[row.status] = row.total;
  return counts;
}

/** Confirming takes a lock on the room row so two confirmations can't oversell the last unit. */
export async function updateEnquiryStatus(db: Database, rawInput: unknown): Promise<Enquiry> {
  const { id, status } = parseOrThrow(enquiryStatusUpdateSchema, rawInput);

  return db.transaction(async (tx) => {
    const [current] = await tx
      .select()
      .from(enquiries)
      .where(eq(enquiries.id, id))
      .for("update");
    if (!current) throw new AppError("NOT_FOUND", "Enquiry not found.");

    if (status === "confirmed" && current.status !== "confirmed") {
      const inventory = await requireRoomInventory(tx, current.roomSlug, { forUpdate: true });
      await assertCapacity(tx, {
        roomSlug: current.roomSlug,
        start: current.checkIn,
        end: current.checkOut,
        totalUnits: inventory.totalUnits,
        excludeEnquiryId: current.id,
      });
    }

    const [updated] = await tx
      .update(enquiries)
      .set({ status })
      .where(eq(enquiries.id, id))
      .returning();
    return updated;
  });
}

function findBookableRoom(input: EnquiryInput): Room {
  const room = roomCatalog.find((candidate) => candidate.slug === input.roomSlug);
  if (!room) throw new AppError("ROOM_NOT_FOUND", "We couldn't find that room.");

  if (input.guests > room.maxOccupancy) {
    const message = `This room fits up to ${room.maxOccupancy} guests.`;
    throw new AppError("VALIDATION_ERROR", message, { fields: { guests: message } });
  }
  return room;
}

async function insertWithUniqueReference(
  db: Database,
  values: Omit<NewEnquiry, "reference">
): Promise<Enquiry> {
  for (let attempt = 0; attempt < REFERENCE_MAX_ATTEMPTS; attempt += 1) {
    const [created] = await db
      .insert(enquiries)
      .values({ ...values, reference: generateReference() })
      .onConflictDoNothing({ target: enquiries.reference })
      .returning();
    if (created) return created;
  }
  throw new Error("Could not allocate a unique enquiry reference");
}
