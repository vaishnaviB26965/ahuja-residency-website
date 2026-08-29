import {
  hotelCities,
  serviceApartmentCities,
} from "../content/property-cities.ts";

export type PropertyType = "hotel" | "service-apartment";

export type PropertyIdentity = {
  propertyType: PropertyType;
  slug: string;
};

type PropertyIdentityUpdate = Partial<PropertyIdentity>;

const citySlugs = {
  hotel: new Set(hotelCities.map((city) => city.toLowerCase())),
  "service-apartment": new Set(
    serviceApartmentCities.map((city) => city.toLowerCase()),
  ),
};

export function getPropertyPath(property: PropertyIdentity) {
  const directory =
    property.propertyType === "hotel" ? "hotels" : "service-apartments";

  return `/${directory}/${property.slug}/`;
}

export function getPropertyIdentityFromPath(
  path: string,
): PropertyIdentity | undefined {
  const match = path.match(
    /^\/(hotels|service-apartments)\/([a-z0-9]+(?:-[a-z0-9]+)*)\/$/,
  );
  if (!match) {
    return;
  }

  const propertyType =
    match[1] === "hotels" ? "hotel" : "service-apartment";
  const slug = match[2]!;
  if (citySlugs[propertyType].has(slug)) {
    return;
  }

  return { propertyType, slug };
}

export function changesPropertyIdentity(
  current: PropertyIdentity,
  update: PropertyIdentityUpdate,
) {
  return (
    (update.slug !== undefined && update.slug !== current.slug) ||
    (update.propertyType !== undefined &&
      update.propertyType !== current.propertyType)
  );
}

export function getUnpublishedPropertyPaths(
  routes: readonly { path: string }[],
  publishedProperties: readonly PropertyIdentity[],
) {
  const publishedPaths = new Set(publishedProperties.map(getPropertyPath));

  return routes.flatMap(({ path }) =>
    getPropertyIdentityFromPath(path) && !publishedPaths.has(path) ? [path] : [],
  );
}
