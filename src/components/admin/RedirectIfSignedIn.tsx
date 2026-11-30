import { redirect } from "next/navigation";
import { getAdminSession } from "@/server/auth/session";
import { ADMIN_BASE_PATH } from "@/server/constants";

export async function RedirectIfSignedIn() {
  if (await getAdminSession()) redirect(ADMIN_BASE_PATH);
  return null;
}
