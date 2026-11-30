CREATE TYPE "public"."enquiry_status" AS ENUM('new', 'contacted', 'confirmed', 'cancelled');--> statement-breakpoint
CREATE TABLE "admin_users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" varchar(254) NOT NULL,
	"password_hash" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "admin_users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "enquiries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reference" varchar(16) NOT NULL,
	"room_slug" varchar(64) NOT NULL,
	"check_in" date NOT NULL,
	"check_out" date NOT NULL,
	"guests" integer NOT NULL,
	"guest_name" varchar(80) NOT NULL,
	"guest_phone" varchar(20) NOT NULL,
	"message" text,
	"locale" varchar(5) NOT NULL,
	"nightly_rate" integer NOT NULL,
	"currency" varchar(3) NOT NULL,
	"status" "enquiry_status" DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "enquiries_reference_unique" UNIQUE("reference"),
	CONSTRAINT "enquiries_dates_check" CHECK ("enquiries"."check_out" > "enquiries"."check_in"),
	CONSTRAINT "enquiries_guests_check" CHECK ("enquiries"."guests" > 0)
);
--> statement-breakpoint
CREATE TABLE "room_blocks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"room_slug" varchar(64) NOT NULL,
	"start_date" date NOT NULL,
	"end_date" date NOT NULL,
	"units" integer DEFAULT 1 NOT NULL,
	"reason" varchar(200),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "room_blocks_dates_check" CHECK ("room_blocks"."end_date" > "room_blocks"."start_date"),
	CONSTRAINT "room_blocks_units_check" CHECK ("room_blocks"."units" > 0)
);
--> statement-breakpoint
CREATE TABLE "rooms" (
	"slug" varchar(64) PRIMARY KEY NOT NULL,
	"total_units" integer DEFAULT 1 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "rooms_total_units_check" CHECK ("rooms"."total_units" >= 0)
);
--> statement-breakpoint
ALTER TABLE "enquiries" ADD CONSTRAINT "enquiries_room_slug_rooms_slug_fk" FOREIGN KEY ("room_slug") REFERENCES "public"."rooms"("slug") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "room_blocks" ADD CONSTRAINT "room_blocks_room_slug_rooms_slug_fk" FOREIGN KEY ("room_slug") REFERENCES "public"."rooms"("slug") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "enquiries_status_created_idx" ON "enquiries" USING btree ("status","created_at");--> statement-breakpoint
CREATE INDEX "enquiries_room_dates_idx" ON "enquiries" USING btree ("room_slug","check_in","check_out");--> statement-breakpoint
CREATE INDEX "room_blocks_room_dates_idx" ON "room_blocks" USING btree ("room_slug","start_date","end_date");