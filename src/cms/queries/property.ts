import "server-only";

import { draftMode, headers } from "next/headers";

import type { PropertyType } from "@/app/(frontend)/[locale]/_data/propertyContent";
import { getCmsPayload } from "@/cms/get-payload";
import {
  mapCmsPropertyPageData,
  type PropertyPageData,
} from "@/cms/property-page-data";
import type { Locale } from "@/i18n/locales";

export type DraftPropertyPageResult =
  | { mode: "inactive" }
  | { data: PropertyPageData | undefined; mode: "preview" };

export async function queryPublishedPropertyPageData(
  locale: Locale,
  slug: string,
  propertyType: PropertyType,
): Promise<PropertyPageData | undefined> {
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "properties",
    depth: 2,
    draft: false,
    fallbackLocale: false,
    limit: 1,
    locale,
    overrideAccess: false,
    pagination: false,
    where: {
      and: [
        { slug: { equals: slug } },
        { propertyType: { equals: propertyType } },
      ],
    },
  });
  const document = result.docs[0];

  return document ? mapCmsPropertyPageData(document) : undefined;
}

export async function queryDraftPropertyPageData(
  locale: Locale,
  slug: string,
  propertyType: PropertyType,
): Promise<DraftPropertyPageResult> {
  const { isEnabled } = await draftMode();
  if (!isEnabled) {
    return { mode: "inactive" };
  }

  const payload = await getCmsPayload();
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) {
    return { mode: "inactive" };
  }

  const result = await payload.find({
    collection: "properties",
    depth: 2,
    draft: true,
    fallbackLocale: false,
    limit: 1,
    locale,
    overrideAccess: true,
    pagination: false,
    user,
    where: {
      and: [
        { slug: { equals: slug } },
        { propertyType: { equals: propertyType } },
      ],
    },
  });
  const document = result.docs[0];

  return {
    data: document ? mapCmsPropertyPageData(document) : undefined,
    mode: "preview",
  };
}
