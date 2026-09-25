import { publicLocales } from "../i18n/locales.ts";
import type { Page } from "../payload-types.ts";
import {
  getResourcePagePath,
  resourcePageKeys,
  type ResourcePageKey,
} from "./resource-page-routes.ts";

type RevalidatablePage = Pick<Page, "_status" | "pageKey">;

export const RESOURCE_PAGES_CACHE_TAG = "published-resource-pages";

export function getResourcePageRevalidationPaths(
  document: RevalidatablePage,
  previousDocument?: RevalidatablePage,
) {
  if (
    document._status !== "published" &&
    previousDocument?._status !== "published"
  ) {
    return [];
  }

  const keys = new Set<ResourcePageKey>([document.pageKey]);
  if (previousDocument?.pageKey) keys.add(previousDocument.pageKey);
  const paths = new Set<string>();

  for (const key of keys) {
    const path = getResourcePagePath(key).replace(/\/$/, "");
    for (const locale of publicLocales) {
      paths.add(`/${locale}${path}`);
      if (key === "faqs") paths.add(`/${locale}`);
    }
  }

  return [...paths];
}

export function getAllResourcePageRevalidationPaths() {
  const paths = new Set<string>();

  for (const pageKey of resourcePageKeys) {
    const path = getResourcePagePath(pageKey).replace(/\/$/, "");
    for (const locale of publicLocales) {
      paths.add(`/${locale}${path}`);
      if (pageKey === "faqs") paths.add(`/${locale}`);
    }
  }

  return [...paths];
}
