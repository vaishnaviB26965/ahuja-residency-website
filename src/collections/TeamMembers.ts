import type { CollectionConfig } from "payload";

import {
  authenticated,
  authenticatedOrPublished,
  createDraftsOrPublishAsAdministrator,
  releaseAdministrators,
  requireAdministratorToPublishCollection,
  requireAdministratorToRestoreCollectionVersion,
  updateDraftsOrManagePublishedContent,
} from "@/cms/access";
import { importSourceField } from "@/cms/fields";
import { getPreviewUrl } from "@/cms/preview-url";
import { isTeamLinkedInUrl } from "@/cms/team-data";
import { revalidateDeletedTeamMember, revalidateTeamMember } from "@/collections/hooks/revalidateTeam";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";

export const TeamMembers: CollectionConfig = {
  slug: "team-members",
  labels: { singular: "Team Member", plural: "Team Members" },
  access: {
    create: createDraftsOrPublishAsAdministrator,
    delete: releaseAdministrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    defaultColumns: ["name", "role", "section", "sortOrder", "_status"],
    group: "Content",
    preview: (_doc, { locale }) => getPreviewUrl(localizedPath("/our-team/", locale as Locale)),
    useAsTitle: "name",
  },
  defaultSort: "sortOrder",
  fields: [
    { name: "name", type: "text", localized: true, required: true },
    { name: "role", label: "Job title", type: "text", localized: true, required: true },
    {
      name: "portrait", type: "upload", relationTo: "media",
      admin: { description: "Optional approved headshot. Without one, the profile shows text only." },
    },
    {
      name: "biography", type: "textarea", localized: true,
      admin: { description: "Board profiles show an expandable biography. Leadership cards show the portrait, name, job title and LinkedIn; their biography is retained here for editorial use." },
    },
    {
      name: "linkedin", label: "LinkedIn profile", type: "text",
      validate: (value: string | null | undefined) => !value || isTeamLinkedInUrl(value) || "Use an https://www.linkedin.com/in/ profile URL.",
    },
    {
      name: "section", type: "select", required: true, defaultValue: "leadership",
      options: [
        { label: "Board of directors", value: "board" },
        { label: "Leadership team", value: "leadership" },
      ],
    },
    {
      name: "sortOrder", label: "Display order", type: "number", required: true,
      defaultValue: 100, min: 0,
      admin: { description: "Lower numbers appear first within each section and on Partner With Us." },
    },
    { name: "showOnPartner", label: "Show on Partner With Us", type: "checkbox", defaultValue: false },
    {
      name: "fullBiography", label: "Extended biography", type: "blocks",
      admin: { description: "Optional extended profile, preserving paragraphs and lists for expandable Board biographies. An empty profile uses the biography above." },
      blocks: [
        {
          slug: "paragraph", fields: [
            { name: "text", type: "textarea", localized: true, required: true },
          ],
        },
        {
          slug: "list", fields: [
            { name: "items", type: "array", required: true, minRows: 1, fields: [
              { name: "text", type: "text", localized: true, required: true },
            ] },
          ],
        },
      ],
    },
    importSourceField(),
  ],
  hooks: {
    afterChange: [revalidateTeamMember],
    afterDelete: [revalidateDeletedTeamMember],
    beforeChange: [requireAdministratorToPublishCollection],
    beforeOperation: [requireAdministratorToRestoreCollectionVersion],
  },
  versions: { drafts: true },
};
