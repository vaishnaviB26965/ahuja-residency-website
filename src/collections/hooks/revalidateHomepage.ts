import { revalidatePath, revalidateTag } from "next/cache";
import type { GlobalAfterChangeHook } from "payload";

import { HOMEPAGE_CACHE_TAG } from "@/cms/homepage-data";

export const revalidateHomepage: GlobalAfterChangeHook = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    // Saving a draft can precede unpublishing; always expire the published read.
    revalidateTag(HOMEPAGE_CACHE_TAG, { expire: 0 });
    revalidatePath("/en");
    revalidatePath("/ja");
  }
  return doc;
};
