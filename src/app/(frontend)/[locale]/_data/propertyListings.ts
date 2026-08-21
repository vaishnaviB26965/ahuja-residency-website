import "server-only";

import { cache } from "react";

import {
  getPropertyListingsContent,
  localizePropertyListings,
} from "@/content/property-listings";
import { getCmsOwnedPropertySlugs } from "@/cms/property-ownership";
import {
  mergePropertyListings,
  type OrderedPropertyListing,
} from "@/cms/property-listing-data";
import { queryPublishedPropertyListings } from "@/cms/queries/property-listings";
import type { Locale } from "@/i18n/locales";

import { hotels } from "../hotels/data";
import { serviceApartments } from "../service-apartments/data";
import type { PropertyType } from "./propertyContent";

export const getPropertyListings = cache(
  async (locale: Locale, propertyType: PropertyType) => {
    const source = propertyType === "hotel" ? hotels : serviceApartments;
    const copy = getPropertyListingsContent(locale);
    const localizedCopy =
      propertyType === "hotel"
        ? copy.hotels.listings
        : copy.serviceApartments.listings;
    const snapshotListings: OrderedPropertyListing[] = localizePropertyListings(
      source.map((listing, sortOrder) => ({ ...listing, sortOrder })),
      localizedCopy,
    );
    const cmsOwnedSlugs = getCmsOwnedPropertySlugs(propertyType);
    const cmsListings = await queryPublishedPropertyListings(
      locale,
      propertyType,
      cmsOwnedSlugs,
    );

    return mergePropertyListings(
      snapshotListings,
      cmsListings,
      cmsOwnedSlugs,
    );
  },
);
