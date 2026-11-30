import { z } from "zod";
import { ENQUIRY_STATUSES } from "@/lib/constants";
import { PASSWORD_MIN_LENGTH } from "@/server/constants";
import type {
  EnquiryFilters,
  EnquiryStatusUpdate,
  RoomBlockInput,
  RoomInventoryUpdate,
} from "@/types";

const email = z.string().trim().toLowerCase().pipe(z.email());
const roomSlug = z.string().trim().min(1).max(64);

export const loginSchema = z.object({
  email,
  password: z.string().min(1).max(256),
});

export const adminCredentialsSchema = z.object({
  email,
  password: z
    .string()
    .min(PASSWORD_MIN_LENGTH, `Use at least ${PASSWORD_MIN_LENGTH} characters.`)
    .max(256),
});

export const recordIdSchema = z.uuid();

export const enquiryStatusUpdateSchema: z.ZodType<EnquiryStatusUpdate> = z.object({
  id: recordIdSchema,
  status: z.enum(ENQUIRY_STATUSES),
});

export const roomInventoryUpdateSchema: z.ZodType<RoomInventoryUpdate> = z.object({
  slug: roomSlug,
  totalUnits: z.coerce.number().int().min(0).max(50),
  isActive: z.boolean(),
});

export const roomBlockInputSchema: z.ZodType<RoomBlockInput> = z
  .object({
    roomSlug,
    startDate: z.iso.date(),
    endDate: z.iso.date(),
    units: z.coerce.number().int().min(1).max(50),
    reason: z
      .string()
      .trim()
      .max(200)
      .optional()
      .transform((value) => value || undefined),
  })
  .refine((block) => block.endDate > block.startDate, {
    message: "The end date must be after the start date.",
    path: ["endDate"],
  });

/** Unknown filter values from the URL fall back to "no filter" instead of erroring. */
export const enquiryFiltersSchema: z.ZodType<EnquiryFilters> = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional().catch(undefined),
  query: z
    .string()
    .trim()
    .max(80)
    .optional()
    .catch(undefined)
    .transform((value) => value || undefined),
});
