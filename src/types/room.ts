import type { LocaleString } from "./common";

export type RoomView = "river" | "town";

export interface RoomAmenity {
  id: string;
  label: LocaleString;
  icon: string;
}

export interface Room {
  slug: string;
  name: LocaleString;
  description: LocaleString;
  shortDescription: LocaleString;
  price: number;
  currency: string;
  maxOccupancy: number;
  bedConfig: LocaleString;
  roomSize?: string;
  amenities: string[];
  images: string[];
  view: RoomView;
  featured?: boolean;
}
