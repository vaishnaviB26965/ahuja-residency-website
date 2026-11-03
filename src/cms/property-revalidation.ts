import type { Property } from "../payload-types.ts";
import { getAllVenueRevalidationPaths } from "./venue-revalidation.ts";
import {
  hotelCities,
  serviceApartmentCities,
} from "../content/property-cities.ts";
import { publicLocales } from "../i18n/locales.ts";
import type { PropertyIdentity, PropertyType } from "./property-routes.ts";

type PropertyRoute = PropertyIdentity;
type RevalidatableProperty = PropertyRoute & Pick<Property, "_status">;

export const PROPERTY_LISTINGS_CACHE_TAG = "published-property-listings";

export const PROPERTY_DETAIL_REVALIDATION_PATTERNS = [
  "/(frontend)/[locale]/hotels/[slug]",
  "/(frontend)/[locale]/service-apartments/[slug]",
] as const;

export function getPropertyListingsCacheScope(
  environment: Readonly<Record<string, string | undefined>> = process.env,
) {
  return (
    environment.VERCEL_DEPLOYMENT_ID ?? environment.VERCEL_URL ?? "local"
  );
}

function addPropertyPaths(
  paths: Set<string>,
  property: PropertyRoute,
) {
  const directory =
    property.propertyType === "hotel" ? "hotels" : "service-apartments";
  addPropertyAggregatePaths(paths, property.propertyType);

  for (const locale of publicLocales) {
    paths.add(`/${locale}/${directory}/${property.slug}`);
  }
}

function addPropertyAggregatePaths(
  paths: Set<string>,
  propertyType: PropertyType,
) {
  const directory =
    propertyType === "hotel" ? "hotels" : "service-apartments";
  const cities =
    propertyType === "hotel" ? hotelCities : serviceApartmentCities;

  for (const locale of publicLocales) {
    paths.add(`/${locale}/${directory}`);
    for (const city of cities) {
      paths.add(`/${locale}/${directory}/${city.toLowerCase()}`);
    }
    paths.add(`/${locale}/blogs/search-listing`);
    paths.add(`/${locale}`);
  }
}

export function getPropertyRevalidationPaths(
  document: RevalidatableProperty,
  previousDocument?: RevalidatableProperty,
) {
  const paths = new Set<string>();

  if (document._status === "published") {
    addPropertyPaths(paths, document);
  }

  if (previousDocument?._status === "published") {
    addPropertyPaths(paths, previousDocument);
  }

  // `revalidatePropertyPaths` also expires both dynamic detail route patterns,
  // so every related-card consumer refreshes against the published listing set.
  // Venue pages also display their parent property's name and map.
  if (paths.size) for (const path of getAllVenueRevalidationPaths()) paths.add(path);
  return [...paths];
}

export function getAllPropertyRevalidationPaths() {
  const paths = new Set<string>();

  addPropertyAggregatePaths(paths, "hotel");
  addPropertyAggregatePaths(paths, "service-apartment");

  return [...paths];
}

type VersionedDependency = Pick<Property, "_status">;

export function getVersionedDependencyRevalidationPaths(
  document: VersionedDependency,
  previousDocument?: VersionedDependency,
) {
  return document._status === "published" ||
    previousDocument?._status === "published"
    ? getAllPropertyRevalidationPaths()
    : [];
}
