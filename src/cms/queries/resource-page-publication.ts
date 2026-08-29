import "server-only";

import { getCmsPayload } from "@/cms/get-payload";
import {
  resourcePageKeys,
  type ResourcePageKey,
} from "@/cms/resource-page-routes";

export async function queryPublishedResourcePageKeys() {
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "pages",
    depth: 0,
    draft: false,
    limit: resourcePageKeys.length,
    overrideAccess: false,
    pagination: false,
    select: { pageKey: true },
    where: { pageKey: { in: [...resourcePageKeys] } },
  });

  return result.docs.map(({ pageKey }) => ({
    pageKey: pageKey as ResourcePageKey,
  }));
}
