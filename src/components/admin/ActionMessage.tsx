import { cn } from "@/lib/utils";
import type { ActionState } from "@/types";

interface ActionMessageProps {
  state: ActionState;
  className?: string;
}

export function ActionMessage({ state, className }: ActionMessageProps) {
  if (state.status === "idle" || !state.message) return null;

  const isError = state.status === "error";
  return (
    <p
      role={isError ? "alert" : "status"}
      className={cn("text-sm", isError ? "text-red-700" : "text-emerald-700", className)}
    >
      {state.message}
    </p>
  );
}
