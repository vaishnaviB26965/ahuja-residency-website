import "server-only";

import { cache } from "react";

import {
  queryDraftPropertyPageData,
  queryPublishedPropertyPageData,
} from "@/cms/queries/property";
import type { Locale } from "@/i18n/locales";
import { isPublicPropertyIdentity } from "@/i18n/public-property-routes";

import type { PropertyType } from "./propertyContent";

export const getPropertyPageData = cache(
  async (locale: Locale, slug: string, propertyType: PropertyType) => {
    const preview = await queryDraftPropertyPageData(locale, slug, propertyType);
    if (preview.mode === "preview") {
      return preview.data;
    }

    if (!(await isPublicPropertyIdentity(slug, propertyType))) {
      return;
    }

    return queryPublishedPropertyPageData(locale, slug, propertyType);
  },
);
