import "server-only";

import { cache } from "react";

import { isCmsOwnedProperty } from "@/cms/property-ownership";
import {
  queryDraftPropertyPageData,
  queryPublishedPropertyPageData,
} from "@/cms/queries/property";
import type { Locale } from "@/i18n/locales";

import { getPropertyBookingConfig } from "./booking";
import { findProperty, type PropertyType } from "./propertyContent";

export const getPropertyPageData = cache(
  async (locale: Locale, slug: string, propertyType: PropertyType) => {
    const preview = await queryDraftPropertyPageData(locale, slug, propertyType);
    if (preview.mode === "preview") {
      return preview.data;
    }

    if (isCmsOwnedProperty(slug, propertyType)) {
      return queryPublishedPropertyPageData(locale, slug, propertyType);
    }

    const property = findProperty(locale, slug, propertyType);
    if (!property) {
      return;
    }

    return {
      booking:
        property.actionMode === "booking"
          ? getPropertyBookingConfig(property.slug)
          : null,
      property,
    };
  },
);
