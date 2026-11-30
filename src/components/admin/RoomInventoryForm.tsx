"use client";

import { useActionState } from "react";
import { updateRoomInventoryAction } from "@/app/admin/actions";
import { IDLE_ACTION_STATE } from "@/lib/constants";
import type { RoomInventoryUpdate } from "@/types";
import { ActionMessage } from "./ActionMessage";
import { adminInputClass, adminPrimaryButtonClass } from "./admin-styles";

interface RoomInventoryFormProps {
  roomName: string;
  room: RoomInventoryUpdate;
}

export function RoomInventoryForm({ roomName, room }: RoomInventoryFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateRoomInventoryAction,
    IDLE_ACTION_STATE
  );

  return (
    <form
      action={formAction}
      className="flex flex-wrap items-end gap-4 rounded-xl border border-warm-sand/60 bg-white p-4"
    >
      <input type="hidden" name="slug" value={room.slug} />
      <div className="min-w-40 flex-1">
        <p className="font-medium text-charcoal">{roomName}</p>
        <p className="text-xs text-muted-foreground">{room.slug}</p>
      </div>
      <label className="text-sm text-charcoal">
        <span className="mb-1 block text-xs text-muted-foreground">Rooms of this type</span>
        <input
          type="number"
          name="totalUnits"
          min={0}
          max={50}
          required
          defaultValue={room.totalUnits}
          className={`${adminInputClass} w-24`}
        />
      </label>
      <label className="flex items-center gap-2 pb-2 text-sm text-charcoal">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={room.isActive}
          className="h-4 w-4 accent-river-teal"
        />
        Online enquiries
      </label>
      <button type="submit" disabled={isPending} className={adminPrimaryButtonClass}>
        Save
      </button>
      <ActionMessage state={state} className="w-full" />
    </form>
  );
}
