import "server-only";

import { draftMode, headers } from "next/headers";
import { cache } from "react";

import { isProductionDeployment } from "@/cms/access";
import { getCmsPayload } from "@/cms/get-payload";

export const getCmsPreviewUser = cache(async () => {
  if (isProductionDeployment()) return undefined;

  const { isEnabled } = await draftMode();
  if (!isEnabled) return undefined;

  const payload = await getCmsPayload();
  const { user } = await payload.auth({ headers: await headers() });
  return user ?? undefined;
});
