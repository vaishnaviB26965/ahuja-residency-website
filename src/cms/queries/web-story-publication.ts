import "server-only";

import { getCmsPayload } from "@/cms/get-payload";

export async function queryPublishedWebStorySlugs(
  publicSlugs: readonly string[],
) {
  if (publicSlugs.length === 0) return [];

  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "web-stories",
    depth: 0,
    draft: false,
    limit: publicSlugs.length,
    overrideAccess: false,
    pagination: false,
    select: { slug: true },
    where: { slug: { in: [...publicSlugs] } },
  });

  return result.docs.map(({ slug }) => ({ slug }));
}
