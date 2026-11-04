import "server-only";

import { getCmsPayload } from "@/cms/get-payload";

export async function queryPublishedPostSlugs() {
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "posts",
    depth: 0,
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: { slug: true },
  });

  return result.docs.map(({ slug }) => ({ slug }));
}
