import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { BOOKING_LIMITS, ENQUIRY_STATUSES } from "@/lib/constants";

export const enquiryStatus = pgEnum("enquiry_status", ENQUIRY_STATUSES);

const createdAt = timestamp("created_at", { withTimezone: true })
  .notNull()
  .defaultNow();

const updatedAt = timestamp("updated_at", { withTimezone: true })
  .notNull()
  .defaultNow()
  .$onUpdate(() => new Date());

export const rooms = pgTable(
  "rooms",
  {
    slug: varchar("slug", { length: 64 }).primaryKey(),
    totalUnits: integer("total_units").notNull().default(1),
    isActive: boolean("is_active").notNull().default(true),
    createdAt,
    updatedAt,
  },
  (table) => [check("rooms_total_units_check", sql`${table.totalUnits} >= 0`)]
);

export const enquiries = pgTable(
  "enquiries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    reference: varchar("reference", { length: 16 }).notNull().unique(),
    roomSlug: varchar("room_slug", { length: 64 })
      .notNull()
      .references(() => rooms.slug),
    checkIn: date("check_in", { mode: "string" }).notNull(),
    checkOut: date("check_out", { mode: "string" }).notNull(),
    guests: integer("guests").notNull(),
    guestName: varchar("guest_name", {
      length: BOOKING_LIMITS.guestNameMaxLength,
    }).notNull(),
    guestPhone: varchar("guest_phone", { length: 20 }).notNull(),
    message: text("message"),
    locale: varchar("locale", { length: 5 }).notNull(),
    nightlyRate: integer("nightly_rate").notNull(),
    currency: varchar("currency", { length: 3 }).notNull(),
    status: enquiryStatus("status").notNull().default("new"),
    createdAt,
    updatedAt,
  },
  (table) => [
    index("enquiries_status_created_idx").on(table.status, table.createdAt),
    index("enquiries_room_dates_idx").on(
      table.roomSlug,
      table.checkIn,
      table.checkOut
    ),
    check("enquiries_dates_check", sql`${table.checkOut} > ${table.checkIn}`),
    check("enquiries_guests_check", sql`${table.guests} > 0`),
  ]
);

export const roomBlocks = pgTable(
  "room_blocks",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    roomSlug: varchar("room_slug", { length: 64 })
      .notNull()
      .references(() => rooms.slug, { onDelete: "cascade" }),
    startDate: date("start_date", { mode: "string" }).notNull(),
    endDate: date("end_date", { mode: "string" }).notNull(),
    units: integer("units").notNull().default(1),
    reason: varchar("reason", { length: 200 }),
    createdAt,
  },
  (table) => [
    index("room_blocks_room_dates_idx").on(
      table.roomSlug,
      table.startDate,
      table.endDate
    ),
    check("room_blocks_dates_check", sql`${table.endDate} > ${table.startDate}`),
    check("room_blocks_units_check", sql`${table.units} > 0`),
  ]
);

export const adminUsers = pgTable("admin_users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 254 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt,
  updatedAt,
});
