"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { endAdminSession, requireAdmin, startAdminSession } from "@/server/auth/session";
import { ADMIN_BASE_PATH, ADMIN_LOGIN_PATH } from "@/server/constants";
import { getDb } from "@/server/db/client";
import { toActionError } from "@/server/errors";
import { getFormString } from "@/server/helpers";
import { getClientIp } from "@/server/http";
import { loginRateLimiter } from "@/server/rate-limit";
import { authenticateAdmin } from "@/server/services/admin-users";
import { updateEnquiryStatus } from "@/server/services/enquiries";
import { createRoomBlock, deleteRoomBlock } from "@/server/services/room-blocks";
import { updateRoomInventory } from "@/server/services/rooms";
import type { ActionState, Database } from "@/types";

export async function loginAction(
  _previous: ActionState,
  formData: FormData
): Promise<ActionState> {
  const rateLimit = loginRateLimiter.check(getClientIp(await headers()));
  if (!rateLimit.allowed) {
    return {
      status: "error",
      message: "Too many sign-in attempts. Please wait a few minutes and try again.",
    };
  }

  const session = await authenticateAdmin(getDb(), {
    email: getFormString(formData, "email"),
    password: getFormString(formData, "password"),
  });
  if (!session) return { status: "error", message: "Incorrect email or password." };

  await startAdminSession(session);
  redirect(ADMIN_BASE_PATH);
}

export async function logoutAction(): Promise<void> {
  await endAdminSession();
  redirect(ADMIN_LOGIN_PATH);
}

export async function updateEnquiryStatusAction(
  _previous: ActionState,
  formData: FormData
): Promise<ActionState> {
  return runAdminMutation(
    (db) =>
      updateEnquiryStatus(db, {
        id: getFormString(formData, "id"),
        status: getFormString(formData, "status"),
      }),
    "Enquiry updated."
  );
}

export async function updateRoomInventoryAction(
  _previous: ActionState,
  formData: FormData
): Promise<ActionState> {
  return runAdminMutation(
    (db) =>
      updateRoomInventory(db, {
        slug: getFormString(formData, "slug"),
        totalUnits: getFormString(formData, "totalUnits"),
        isActive: formData.get("isActive") === "on",
      }),
    "Room settings saved."
  );
}

export async function createRoomBlockAction(
  _previous: ActionState,
  formData: FormData
): Promise<ActionState> {
  return runAdminMutation(
    (db) =>
      createRoomBlock(db, {
        roomSlug: getFormString(formData, "roomSlug"),
        startDate: getFormString(formData, "startDate"),
        endDate: getFormString(formData, "endDate"),
        units: getFormString(formData, "units"),
        reason: getFormString(formData, "reason"),
      }),
    "Dates blocked."
  );
}

export async function deleteRoomBlockAction(formData: FormData): Promise<void> {
  await runAdminMutation(
    (db) => deleteRoomBlock(db, getFormString(formData, "id")),
    "Block removed."
  );
}

async function runAdminMutation(
  mutation: (db: Database) => Promise<unknown>,
  successMessage: string
): Promise<ActionState> {
  await requireAdmin();
  try {
    await mutation(getDb());
  } catch (error) {
    return toActionError(error);
  }
  refresh();
  return { status: "success", message: successMessage };
}
