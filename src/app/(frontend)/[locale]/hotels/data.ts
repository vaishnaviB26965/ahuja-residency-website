import type { PropertyListingSource } from "@/content/property-listings";
import type { HotelCity } from "../../../../content/property-cities.ts";

export {
  hotelCities,
  type HotelCity,
} from "../../../../content/property-cities.ts";

export const hotels: readonly PropertyListingSource<HotelCity>[] = [];
