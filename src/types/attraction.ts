import type { LocaleString } from "./common";

export interface Attraction {
  id: string;
  name: LocaleString;
  description: LocaleString;
  distance?: string;
  image: string;
}
