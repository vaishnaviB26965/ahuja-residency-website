import { revalidatePath, revalidateTag } from "next/cache";
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload";
import { getAllTeamRevalidationPaths, TEAM_CACHE_TAG } from "@/cms/team-revalidation";
import type { Media, TeamMember } from "@/payload-types";

function revalidateTeamPaths() {
  revalidateTag(TEAM_CACHE_TAG, { expire: 0 });
  for (const path of getAllTeamRevalidationPaths()) revalidatePath(path);
}

export const revalidateTeamMember: CollectionAfterChangeHook<TeamMember> = ({ doc, req }) => {
  // After draft edits, previousDoc can itself be a draft while a public version exists.
  if (!req.context.disableRevalidate) revalidateTeamPaths();
  return doc;
};

export const revalidateDeletedTeamMember: CollectionAfterDeleteHook<TeamMember> = ({ doc, req }) => {
  if (!req.context.disableRevalidate) revalidateTeamPaths();
  return doc;
};

export const revalidateTeamMedia: CollectionAfterChangeHook<Media> = ({ doc, req }) => {
  if (!req.context.disableRevalidate) revalidateTeamPaths();
  return doc;
};

export const revalidateDeletedTeamMedia: CollectionAfterDeleteHook<Media> = ({ doc, req }) => {
  if (!req.context.disableRevalidate) revalidateTeamPaths();
  return doc;
};
