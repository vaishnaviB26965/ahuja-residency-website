import "server-only";

import {
  getPropertyIdentityFromPath,
  type PropertyIdentity,
  type PropertyType,
} from "@/cms/property-routes";

import { readPublicRouteManifest } from "./public-route-manifest.server.mjs";

let identitiesPromise: Promise<PropertyIdentity[]> | undefined;

export function readPublicPropertyIdentities() {
  identitiesPromise ??= readPublicRouteManifest().then((routes) =>
    routes.flatMap(({ path, policy }) => {
      const identity = policy === "index" ? getPropertyIdentityFromPath(path) : undefined;
      return identity ? [identity] : [];
    }),
  );

  return identitiesPromise;
}

export async function getPublicPropertySlugs(propertyType: PropertyType) {
  return (await readPublicPropertyIdentities())
    .filter((property) => property.propertyType === propertyType)
    .map(({ slug }) => slug);
}

export async function isPublicPropertyIdentity(
  slug: string,
  propertyType: PropertyType,
) {
  return (await readPublicPropertyIdentities()).some(
    (property) =>
      property.slug === slug && property.propertyType === propertyType,
  );
}
