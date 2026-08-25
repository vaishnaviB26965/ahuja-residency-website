import type { Property } from "../payload-types.ts";
import {
  hotelCities,
  serviceApartmentCities,
} from "../content/property-cities.ts";
import { publicLocales } from "../i18n/locales.ts";
import {
  cmsOwnedProperties,
  type CmsOwnedProperty,
} from "./property-ownership.ts";

type PropertyRoute = Pick<Property, "propertyType" | "slug">;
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
  const cities =
    property.propertyType === "hotel" ? hotelCities : serviceApartmentCities;

  for (const locale of publicLocales) {
    paths.add(`/${locale}/${directory}/${property.slug}`);
    paths.add(`/${locale}/${directory}`);
    for (const city of cities) {
      paths.add(`/${locale}/${directory}/${city.toLowerCase()}`);
    }
    paths.add(`/${locale}/blogs/search-listing`);
    paths.add(`/${locale}`);
  }
}

function addOwnedPropertyDetailPaths(paths: Set<string>) {
  for (const property of cmsOwnedProperties) {
    const directory =
      property.propertyType === "hotel" ? "hotels" : "service-apartments";
    for (const locale of publicLocales) {
      paths.add(`/${locale}/${directory}/${property.slug}`);
    }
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

  if (
    document._status === "published" ||
    previousDocument?._status === "published"
  ) {
    // Related-property cards are resolved from the published listing set. Refresh
    // every owned detail route so an unpublish omits that card instead of serving a
    // stale relationship or failing the referring page.
    addOwnedPropertyDetailPaths(paths);
  }

  return [...paths];
}

export function getOwnedPropertyRevalidationPaths(
  ownedProperties: readonly CmsOwnedProperty[] = cmsOwnedProperties,
) {
  const paths = new Set<string>();

  for (const property of ownedProperties) {
    addPropertyPaths(paths, property);
  }

  return [...paths];
}

type VersionedDependency = Pick<Property, "_status">;

export function getVersionedDependencyRevalidationPaths(
  document: VersionedDependency,
  previousDocument?: VersionedDependency,
  ownedProperties: readonly CmsOwnedProperty[] = cmsOwnedProperties,
) {
  return document._status === "published" ||
    previousDocument?._status === "published"
    ? getOwnedPropertyRevalidationPaths(ownedProperties)
    : [];
}
