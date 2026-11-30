import { Trash2 } from "lucide-react";
import { deleteRoomBlockAction } from "@/app/admin/actions";
import { formatDisplayDate } from "@/lib/date-helpers";
import type { RoomBlock } from "@/types";
import { adminSecondaryButtonClass } from "./admin-styles";

interface RoomBlockListProps {
  blocks: RoomBlock[];
  roomNames: Map<string, string>;
}

export function RoomBlockList({ blocks, roomNames }: RoomBlockListProps) {
  if (blocks.length === 0) {
    return <p className="text-sm text-muted-foreground">No upcoming blocked dates.</p>;
  }

  return (
    <ul className="divide-y divide-warm-sand/50 rounded-2xl border border-warm-sand/60 bg-white">
      {blocks.map((block) => (
        <li key={block.id} className="flex items-center justify-between gap-3 p-4">
          <div>
            <p className="font-medium text-charcoal">
              {roomNames.get(block.roomSlug) ?? block.roomSlug}
            </p>
            <p className="text-sm text-muted-foreground">
              {formatDisplayDate(block.startDate)} → {formatDisplayDate(block.endDate)} ·{" "}
              {block.units} {block.units === 1 ? "room" : "rooms"}
              {block.reason ? ` · ${block.reason}` : ""}
            </p>
          </div>
          <form action={deleteRoomBlockAction}>
            <input type="hidden" name="id" value={block.id} />
            <button type="submit" className={adminSecondaryButtonClass}>
              <Trash2 className="h-4 w-4" />
              Remove
            </button>
          </form>
        </li>
      ))}
    </ul>
  );
}
