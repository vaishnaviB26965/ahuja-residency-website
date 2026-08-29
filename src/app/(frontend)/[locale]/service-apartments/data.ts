import type { PropertyListingSource } from "@/content/property-listings";
import type { ServiceApartmentCity } from "../../../../content/property-cities.ts";

export {
  serviceApartmentCities,
  type ServiceApartmentCity,
} from "../../../../content/property-cities.ts";

export const serviceApartments: readonly PropertyListingSource<ServiceApartmentCity>[] =
  [];
