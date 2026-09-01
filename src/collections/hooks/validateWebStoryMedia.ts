import type { CollectionBeforeChangeHook, Payload } from "payload";
import { APIError } from "payload";

import {
  getWebStoryAssetDimensionError,
  type WebStoryAssetKind,
} from "@/cms/web-story-media";
import type { WebStory } from "@/payload-types";

export const validateWebStoryMedia: CollectionBeforeChangeHook<WebStory> = async ({
  data,
  originalDoc,
  req,
}) => {
  const status = data._status ?? originalDoc?._status;
  if (status !== "published") return data;

  await validateAsset(
    req.payload,
    "publisher logo",
    data.publisherLogo ?? originalDoc?.publisherLogo,
  );
  await validateAsset(
    req.payload,
    "portrait poster",
    data.posterImage ?? originalDoc?.posterImage,
  );
  await validateOptionalAsset(
    req.payload,
    "landscape poster",
    data.posterLandscape ?? originalDoc?.posterLandscape,
  );
  await validateOptionalAsset(
    req.payload,
    "square poster",
    data.posterSquare ?? originalDoc?.posterSquare,
  );
  return data;
};

async function validateOptionalAsset(
  payload: Payload,
  kind: WebStoryAssetKind,
  value: unknown,
) {
  if (value !== null && value !== undefined) await validateAsset(payload, kind, value);
}

async function validateAsset(
  payload: Payload,
  kind: WebStoryAssetKind,
  value: unknown,
) {
  const id = relationshipId(value);
  if (id === undefined) throw new APIError(`Add a ${kind}.`, 400);
  const media = await payload.findByID({
    collection: "media",
    depth: 0,
    id,
    overrideAccess: true,
    showHiddenFields: true,
  });
  const error = getWebStoryAssetDimensionError(kind, media);
  if (error) throw new APIError(error, 400);
}

function relationshipId(value: unknown) {
  if (typeof value === "number" || typeof value === "string") return value;
  if (value && typeof value === "object" && "id" in value) {
    const id = (value as { id?: unknown }).id;
    if (typeof id === "number" || typeof id === "string") return id;
  }
  return undefined;
}
