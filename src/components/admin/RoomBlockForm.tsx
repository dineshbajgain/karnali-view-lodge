"use client";

import { useActionState } from "react";
import { createRoomBlockAction } from "@/app/admin/actions";
import { IDLE_ACTION_STATE } from "@/lib/constants";
import { addDays } from "@/lib/date-helpers";
import type { RoomOption } from "@/types";
import { ActionMessage } from "./ActionMessage";
import {
  adminCardClass,
  adminInputClass,
  adminLabelClass,
  adminPrimaryButtonClass,
} from "./admin-styles";

interface RoomBlockFormProps {
  rooms: RoomOption[];
  today: string;
}

export function RoomBlockForm({ rooms, today }: RoomBlockFormProps) {
  const [state, formAction, isPending] = useActionState(createRoomBlockAction, IDLE_ACTION_STATE);

  return (
    <form action={formAction} className={`${adminCardClass} grid gap-4 sm:grid-cols-2`}>
      <div className="sm:col-span-2">
        <label htmlFor="block-room" className={adminLabelClass}>
          Room
        </label>
        <select id="block-room" name="roomSlug" required className={adminInputClass}>
          {rooms.map((room) => (
            <option key={room.slug} value={room.slug}>
              {room.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="block-start" className={adminLabelClass}>
          From (first night)
        </label>
        <input
          id="block-start"
          type="date"
          name="startDate"
          min={today}
          required
          className={adminInputClass}
        />
      </div>
      <div>
        <label htmlFor="block-end" className={adminLabelClass}>
          Until (check-out day)
        </label>
        <input
          id="block-end"
          type="date"
          name="endDate"
          min={addDays(today, 1)}
          required
          className={adminInputClass}
        />
      </div>
      <div>
        <label htmlFor="block-units" className={adminLabelClass}>
          Rooms to block
        </label>
        <input
          id="block-units"
          type="number"
          name="units"
          min={1}
          max={50}
          defaultValue={1}
          required
          className={adminInputClass}
        />
      </div>
      <div>
        <label htmlFor="block-reason" className={adminLabelClass}>
          Note (optional)
        </label>
        <input
          id="block-reason"
          type="text"
          name="reason"
          maxLength={200}
          placeholder="Phone booking, maintenance…"
          className={adminInputClass}
        />
      </div>
      <ActionMessage state={state} className="sm:col-span-2" />
      <button
        type="submit"
        disabled={isPending}
        className={`${adminPrimaryButtonClass} sm:col-span-2`}
      >
        Block dates
      </button>
    </form>
  );
}
