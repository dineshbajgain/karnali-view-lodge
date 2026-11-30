"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/admin/actions";
import { IDLE_ACTION_STATE } from "@/lib/constants";
import { ActionMessage } from "./ActionMessage";
import { adminInputClass, adminLabelClass, adminPrimaryButtonClass } from "./admin-styles";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, IDLE_ACTION_STATE);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className={adminLabelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          className={adminInputClass}
        />
      </div>
      <div>
        <label htmlFor="password" className={adminLabelClass}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={adminInputClass}
        />
      </div>
      <ActionMessage state={state} />
      <button type="submit" disabled={isPending} className={`${adminPrimaryButtonClass} w-full py-2.5`}>
        {isPending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
