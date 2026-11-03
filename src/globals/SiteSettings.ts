import type {
  GlobalConfig,
  TextFieldSingleValidation,
} from "payload";

import {
  authenticated,
  requireAdministratorToPublishGlobal,
  requireAdministratorToRestoreGlobalVersion,
  updateDraftsOrManagePublishedContent,
} from "@/cms/access";
import { getPreviewUrl } from "@/cms/preview-url";
import { revalidateResourceSiteSettings } from "@/collections/hooks/revalidateResourcePage";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";

const validateHttpsUrl: TextFieldSingleValidation = (value) => {
  if (!value) {
    return true;
  }

  try {
    return (
      new URL(value).protocol === "https:" || "Use a complete HTTPS URL."
    );
  } catch {
    return "Use a complete HTTPS URL.";
  }
};

const validatePhone: TextFieldSingleValidation = (value) => {
  if (typeof value !== "string") {
    return true;
  }

  return (
    /^\+?[0-9 ()-]{7,25}$/.test(value) ||
    "Use a valid telephone number, including the country code when applicable."
  );
};

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  access: {
    read: authenticated,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    group: "Settings",
    description: "Site-wide settings. Blank optional logo, contact, social and footer overrides retain the template defaults. The first telephone number is used in the header; all are listed in the footer. These contacts do not change enquiry delivery recipients or the WhatsApp account.",
    preview: (_doc, { locale }) =>
      getPreviewUrl(localizedPath("/our-gallery/", locale as Locale)),
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Identity",
          fields: [
            {
              name: "legalName",
              type: "text",
              label: "Legal name",
              required: true,
            },
            {
              name: "displayName",
              type: "text",
              label: "Display name",
              localized: true,
              required: true,
            },
            {
              name: "primaryLogo",
              type: "upload",
              label: "Primary logo",
              relationTo: "media",
            },
            {
              name: "footerLogo",
              type: "upload",
              label: "Footer logo",
              relationTo: "media",
            },
          ],
        },
        {
          label: "Contact",
          fields: [
            {
              name: "email",
              type: "email",
              label: "Public email",
            },
            {
              name: "phones",
              type: "array",
              fields: [
                {
                  name: "label",
                  type: "text",
                  localized: true,
                  required: true,
                },
                {
                  name: "number",
                  type: "text",
                  required: true,
                  validate: validatePhone,
                },
              ],
              label: "Telephone numbers",
            },
            {
              name: "address",
              type: "textarea",
              label: "Corporate address",
              localized: true,
            },
            {
              name: "contactCta",
              type: "group",
              label: "Shared contact call to action",
              admin: { description: "Used on Gallery, FAQs and Testimonials. Other informational-page contact sections retain their page-specific copy." },
              fields: [
                {
                  name: "overline",
                  type: "text",
                  localized: true,
                },
                {
                  name: "title",
                  type: "text",
                  localized: true,
                },
                {
                  name: "description",
                  type: "textarea",
                  localized: true,
                },
                {
                  name: "contactLabel",
                  type: "text",
                  localized: true,
                },
                {
                  name: "expertLabel",
                  type: "text",
                  localized: true,
                },
                {
                  name: "phoneNumber",
                  type: "text",
                  validate: validatePhone,
                },
                {
                  name: "phoneDisplay",
                  type: "text",
                },
                {
                  name: "backgroundImage",
                  type: "upload",
                  relationTo: "media",
                },
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                },
              ],
            },
          ],
        },
        {
          label: "Social profiles",
          fields: [
            {
              name: "socialProfiles",
              type: "array",
              fields: [
                {
                  name: "platform",
                  type: "select",
                  options: [
                    { label: "Facebook", value: "facebook" },
                    { label: "Instagram", value: "instagram" },
                    { label: "LinkedIn", value: "linkedin" },
                    { label: "YouTube", value: "youtube" },
                  ],
                  required: true,
                },
                {
                  name: "url",
                  type: "text",
                  required: true,
                  validate: validateHttpsUrl,
                },
              ],
            },
          ],
        },
        {
          label: "Upcoming hotels",
          fields: [
            {
              name: "upcomingHotels",
              label: "Coming soon",
              type: "array",
              admin: {
                description: "Announcements only. Add opening dates only after they are confirmed; booking remains on published Property records.",
              },
              fields: [
                { name: "name", type: "text", localized: true, required: true },
                { name: "description", type: "textarea", localized: true, required: true },
              ],
            },
          ],
        },
        {
          label: "Footer",
          fields: [
            {
              name: "footerSummary",
              type: "textarea",
              label: "Footer summary",
              localized: true,
              maxLength: 320,
            },
            {
              name: "legalNotice",
              type: "text",
              admin: {
                description:
                  "Do not include the year; the public site supplies it automatically.",
              },
              label: "Legal notice",
              localized: true,
            },
          ],
        },
        {
          label: "Default SEO",
          fields: [
            {
              name: "defaultTitle",
              type: "text",
              label: "Default title",
              localized: true,
              required: true,
            },
            {
              name: "defaultDescription",
              type: "textarea",
              label: "Default description",
              localized: true,
              maxLength: 160,
              required: true,
            },
            {
              name: "shareImage",
              type: "upload",
              label: "Default share image",
              relationTo: "media",
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateResourceSiteSettings],
    beforeChange: [requireAdministratorToPublishGlobal],
    beforeOperation: [requireAdministratorToRestoreGlobalVersion],
  },
  label: "Site settings",
  versions: {
    drafts: true,
    max: 20,
  },
};
