import { MessageCircle, Phone } from "lucide-react";
import { rooms as roomCatalog } from "@/../content/rooms";
import { buildWhatsAppReplyMessage, buildWhatsAppUrl } from "@/lib/booking-helpers";
import { LODGE_TIME_ZONE } from "@/lib/constants";
import { formatDateTime, formatDisplayDate } from "@/lib/date-helpers";
import { toEnquiryReceipt } from "@/server/services/enquiries";
import type { Enquiry } from "@/types";
import { EnquiryStatusForm } from "./EnquiryStatusForm";
import { StatusBadge } from "./StatusBadge";
import { adminCardClass, adminSecondaryButtonClass } from "./admin-styles";

interface EnquiryCardProps {
  enquiry: Enquiry;
}

export function EnquiryCard({ enquiry }: EnquiryCardProps) {
  const roomName =
    roomCatalog.find((room) => room.slug === enquiry.roomSlug)?.name.en ?? enquiry.roomSlug;
  const { nights, totalPrice, currency } = toEnquiryReceipt(enquiry);
  const details = [
    { label: "Room", value: roomName },
    {
      label: "Dates",
      value: `${formatDisplayDate(enquiry.checkIn)} → ${formatDisplayDate(enquiry.checkOut)}`,
    },
    { label: "Guests · nights", value: `${enquiry.guests} · ${nights}` },
    { label: "Estimate", value: `${currency} ${totalPrice.toLocaleString()}` },
  ];

  return (
    <article className={adminCardClass}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-sm font-semibold text-river-teal">{enquiry.reference}</p>
          <h2 className="mt-1 text-lg font-semibold text-charcoal">{enquiry.guestName}</h2>
          <p className="text-xs text-muted-foreground">
            Received {formatDateTime(enquiry.createdAt, LODGE_TIME_ZONE)}
          </p>
        </div>
        <StatusBadge status={enquiry.status} />
      </div>

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
        {details.map((detail) => (
          <div key={detail.label}>
            <dt className="text-xs text-muted-foreground">{detail.label}</dt>
            <dd className="font-medium text-charcoal">{detail.value}</dd>
          </div>
        ))}
      </dl>

      {enquiry.message && (
        <p className="mt-4 rounded-lg bg-soft-cream p-3 text-sm text-charcoal">{enquiry.message}</p>
      )}

      <div className="mt-4 flex flex-col gap-3 border-t border-warm-sand/40 pt-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <a href={`tel:${enquiry.guestPhone}`} className={adminSecondaryButtonClass}>
            <Phone className="h-4 w-4" />
            {enquiry.guestPhone}
          </a>
          <a
            href={buildWhatsAppUrl(
              enquiry.guestPhone,
              buildWhatsAppReplyMessage(enquiry.guestName, enquiry.reference)
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={adminSecondaryButtonClass}
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
        <EnquiryStatusForm enquiryId={enquiry.id} currentStatus={enquiry.status} />
      </div>
    </article>
  );
}
