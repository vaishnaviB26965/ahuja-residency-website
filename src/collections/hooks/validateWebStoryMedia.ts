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
  const published = originalDoc?.id
    ? await req.payload.findByID({ collection: "web-stories", id: originalDoc.id, draft: false, depth: 0, overrideAccess: true, req })
    : undefined;
  const previousRelease = originalDoc?.id && published?._status !== "published"
    ? await req.payload.findVersions({ collection: "web-stories", where: { and: [{ parent: { equals: originalDoc.id } }, { "version._status": { equals: "published" } }] }, sort: "-updatedAt", limit: 1, depth: 0, overrideAccess: true, req })
    : undefined;
  const retained = published?._status === "published" ? published : previousRelease?.docs[0]?.version;

  await validateAsset(
    req.payload,
    "publisher logo",
    data.publisherLogo ?? originalDoc?.publisherLogo,
    retained?.publisherLogo,
  );
  await validateAsset(
    req.payload,
    "portrait poster",
    data.posterImage ?? originalDoc?.posterImage,
    retained?.posterImage,
  );
  await validateOptionalAsset(
    req.payload,
    "landscape poster",
    data.posterLandscape ?? originalDoc?.posterLandscape,
    retained?.posterLandscape,
  );
  await validateOptionalAsset(
    req.payload,
    "square poster",
    data.posterSquare ?? originalDoc?.posterSquare,
    retained?.posterSquare,
  );
  return data;
};

async function validateOptionalAsset(
  payload: Payload,
  kind: WebStoryAssetKind,
  value: unknown,
  retainedValue?: unknown,
) {
  if (value !== null && value !== undefined) await validateAsset(payload, kind, value, retainedValue);
}

async function validateAsset(
  payload: Payload,
  kind: WebStoryAssetKind,
  value: unknown,
  retainedValue?: unknown,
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
  // Imported public posters predate the geometry rule. Text edits may retain
  // them; a newly selected image must meet today's dimensions. Still resolve
  // every relationship above so a deleted/missing original cannot be retained.
  if (error && id !== relationshipId(retainedValue)) throw new APIError(error, 400);
}

function relationshipId(value: unknown) {
  if (typeof value === "number" || typeof value === "string") return value;
  if (value && typeof value === "object" && "id" in value) {
    const id = (value as { id?: unknown }).id;
    if (typeof id === "number" || typeof id === "string") return id;
  }
  return undefined;
}
