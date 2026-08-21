import type { Property } from "../payload-types.ts";
import { hotelCities } from "../app/(frontend)/[locale]/hotels/data.ts";
import { serviceApartmentCities } from "../app/(frontend)/[locale]/service-apartments/data.ts";
import { publicLocales } from "../i18n/locales.ts";

type RevalidatableProperty = Pick<
  Property,
  "_status" | "propertyType" | "slug"
>;

function addPropertyPaths(
  paths: Set<string>,
  property: RevalidatableProperty,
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

  return [...paths];
}
