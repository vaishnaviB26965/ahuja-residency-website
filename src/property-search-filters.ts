import { resolveStayDates } from "./property-stay-dates.ts";
import {
  hotelCities,
  serviceApartmentCities,
} from "./content/property-cities.ts";
import type { PropertyType } from "./cms/property-routes.ts";

export const stayLengthOptions = [
  "1-day",
  "one-month",
  "one-month-2",
  "10-days",
  "2-3-days",
  "4-5-days",
] as const;

export type StayLength = (typeof stayLengthOptions)[number];

export const propertySearchLocationParam = "field[ap_locations]";
export const propertySearchStayLengthParam = "field[ap_how-many-days]";
export const propertySearchPostTypeParam = "post_type";
export const propertySearchTypeParam = "stay-type";

export const propertySearchLocations = Array.from(
  new Set([...hotelCities, ...serviceApartmentCities]),
).sort((left, right) => left.localeCompare(right));

const stayLengths = new Set<StayLength>(stayLengthOptions);

export type PropertySearchFilters = {
  location?: string;
  propertyType?: PropertyType;
  stayLength?: StayLength;
  dates?: NonNullable<ReturnType<typeof resolveStayDates>>;
};

export function resolvePropertySearchFilters(
  parameters: Record<string, string | string[] | undefined>,
): PropertySearchFilters {
  const requestedLocation = firstValue(
    parameters[propertySearchLocationParam],
  )?.toLowerCase();
  const resolvedLocation = propertySearchLocations.find(
    (candidate) => candidate.toLowerCase() === requestedLocation,
  );
  const requestedStayLength = firstValue(
    parameters[propertySearchStayLengthParam],
  );
  const resolvedStayLength =
    requestedStayLength && stayLengths.has(requestedStayLength as StayLength)
      ? (requestedStayLength as StayLength)
      : undefined;
  const requestedPropertyType = firstValue(parameters[propertySearchTypeParam]);
  const resolvedPropertyType =
    requestedPropertyType === "hotel" ||
    requestedPropertyType === "service-apartment"
      ? requestedPropertyType
      : undefined;

  const dates = resolveStayDates(
    parameters["check-in"],
    parameters["check-out"],
  );

  return {
    ...(dates ? { dates } : {}),
    ...(resolvedLocation ? { location: resolvedLocation } : {}),
    ...(resolvedPropertyType ? { propertyType: resolvedPropertyType } : {}),
    ...(!dates && resolvedStayLength ? { stayLength: resolvedStayLength } : {}),
  };
}

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
