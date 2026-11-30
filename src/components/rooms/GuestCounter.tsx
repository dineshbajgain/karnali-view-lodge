"use client";

import { Minus, Plus, Users } from "lucide-react";

interface GuestCounterProps {
  label: string;
  value: number;
  max: number;
  maxLabel: string;
  onChange: (value: number) => void;
}

export function GuestCounter({ label, value, max, maxLabel, onChange }: GuestCounterProps) {
  return (
    <div>
      <span className="mb-2 block text-sm font-medium text-charcoal">{label}</span>
      <div className="flex items-center gap-4 rounded-lg border border-warm-sand px-4 py-3">
        <Users className="h-4 w-4 text-river-teal" />
        <button
          type="button"
          onClick={() => onChange(Math.max(1, value - 1))}
          className="rounded-full p-1 transition-colors hover:bg-soft-cream disabled:opacity-30"
          disabled={value <= 1}
          aria-label="Decrease guests"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="min-w-[2ch] text-center font-semibold text-charcoal">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          className="rounded-full p-1 transition-colors hover:bg-soft-cream disabled:opacity-30"
          disabled={value >= max}
          aria-label="Increase guests"
        >
          <Plus className="h-4 w-4" />
        </button>
        <span className="ml-auto text-xs text-muted-foreground">{maxLabel}</span>
      </div>
    </div>
  );
}
