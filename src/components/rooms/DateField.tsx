"use client";

import { CalendarDays } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { formatPickerDate, fromIsoDate, toIsoDate } from "@/lib/date-helpers";
import { cn } from "@/lib/utils";

interface DateFieldProps {
  label: string;
  placeholder: string;
  value?: string;
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (date: string | undefined) => void;
  isDateDisabled: (date: string) => boolean;
}

export function DateField({
  label,
  placeholder,
  value,
  isOpen,
  onToggle,
  onSelect,
  isDateDisabled,
}: DateFieldProps) {
  return (
    <div>
      <span className="mb-2 block text-sm font-medium text-charcoal">{label}</span>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={cn(
          "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
          value ? "border-river-teal text-charcoal" : "border-warm-sand text-muted-foreground",
          "hover:border-river-teal"
        )}
      >
        <CalendarDays className="h-4 w-4 text-river-teal" />
        {formatPickerDate(value) || placeholder}
      </button>
      {isOpen && (
        <div className="mt-2">
          <Calendar
            mode="single"
            selected={value ? fromIsoDate(value) : undefined}
            defaultMonth={value ? fromIsoDate(value) : undefined}
            onSelect={(date) => onSelect(date ? toIsoDate(date) : undefined)}
            disabled={(date) => isDateDisabled(toIsoDate(date))}
            className="rounded-lg border border-warm-sand/50"
          />
        </div>
      )}
    </div>
  );
}
