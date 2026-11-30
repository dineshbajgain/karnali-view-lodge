import type { LocaleString } from "./common";

export type FacilityCategory = "accommodation" | "dining" | "services" | "property";

export interface Facility {
  id: string;
  name: LocaleString;
  description: LocaleString;
  icon: string;
  category: FacilityCategory;
  image?: string;
}
