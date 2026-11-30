import { rooms as roomCatalog } from "@/../content/rooms";
import { LODGE_TIME_ZONE } from "@/lib/constants";
import { todayInTimeZone } from "@/lib/date-helpers";
import { requireAdmin } from "@/server/auth/session";
import { getDb } from "@/server/db/client";
import { listCurrentRoomBlocks } from "@/server/services/room-blocks";
import { listRoomInventory } from "@/server/services/rooms";
import { RoomBlockForm } from "./RoomBlockForm";
import { RoomBlockList } from "./RoomBlockList";
import { RoomInventoryForm } from "./RoomInventoryForm";

export async function AvailabilityPanel() {
  await requireAdmin();

  const db = getDb();
  const today = todayInTimeZone(LODGE_TIME_ZONE);
  const [inventory, blocks] = await Promise.all([
    listRoomInventory(db),
    listCurrentRoomBlocks(db, today),
  ]);

  const inventoryBySlug = new Map(inventory.map((room) => [room.slug, room]));
  const bookableRooms = roomCatalog.flatMap((room) => {
    const settings = inventoryBySlug.get(room.slug);
    return settings
      ? [
          {
            slug: room.slug,
            name: room.name.en,
            totalUnits: settings.totalUnits,
            isActive: settings.isActive,
          },
        ]
      : [];
  });
  const roomNames = new Map(bookableRooms.map((room) => [room.slug, room.name]));

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <section>
        <h2 className="font-heading text-xl font-semibold text-charcoal">Rooms</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          How many rooms of each type the lodge has. Set 0 or switch off online enquiries to stop
          bookings for a room type.
        </p>
        <div className="space-y-3">
          {bookableRooms.map(({ name, ...settings }) => (
            <RoomInventoryForm key={settings.slug} roomName={name} room={settings} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-heading text-xl font-semibold text-charcoal">Block dates</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Record walk-in or phone bookings, or close a room for maintenance. Blocked nights show as
          unavailable on the website.
        </p>
        <RoomBlockForm
          rooms={bookableRooms.map(({ slug, name }) => ({ slug, name }))}
          today={today}
        />
        <h3 className="mt-8 mb-3 text-sm font-semibold text-charcoal">Upcoming blocks</h3>
        <RoomBlockList blocks={blocks} roomNames={roomNames} />
      </section>
    </div>
  );
}
