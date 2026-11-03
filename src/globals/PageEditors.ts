import type { Field, GlobalConfig } from "payload";
import { APIError } from "payload";
import {
  authenticated, requireAdministratorToPublishGlobal,
  requireAdministratorToRestoreGlobalVersion, updateDraftsOrManagePublishedContent,
} from "@/cms/access";
import { editorLabel, isSafeEditorialLink, pageEditorDefinitions, pageEditorKeys, pageEditorSlug, type EditorNode } from "@/cms/page-editor-schema";
import { revalidatePageEditor } from "@/collections/hooks/revalidatePageEditor";
import { requireEditorTranslations } from "@/collections/hooks/requireEditorTranslations";
import { getPreviewUrl } from "@/cms/preview-url";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";

import { mergePageEditorUpdate, validatePageEditorContent } from "@/cms/page-editor-validation";

function fieldsFor(nodes: Record<string, EditorNode>, optionalParent = false): Field[] {
  return Object.entries(nodes).map(([name, node]): Field => {
    const common = {
      name: node.storageName ?? name, label: editorLabel(name), required: !optionalParent && !node.optional && !node.nullable,
      ...(nodes.venueKey && ["image", "title", "alt"].includes(name) ? {
        admin: { condition: (_data: unknown, siblings: Record<string, unknown>) => !siblings?.venueKey },
      } : {}),
    };
    switch (node.kind) {
      case "group": return { name, label: common.label, type: "group", fields: fieldsFor(node.fields!, optionalParent || node.optional) };
      case "array": return {
        ...common, type: "array", dbName: node.dbName!,
        minRows: node.min, maxRows: node.max,
        admin: { initCollapsed: true, description: "Edit the existing items. Their number follows this page’s layout. Text is translated separately; item order and images are shared." },
        fields: node.item!.kind === "group" ? fieldsFor(node.item!.fields!, optionalParent) : fieldsFor({ value: node.item! }, optionalParent),
      };
      case "image": return { ...common, type: "upload", relationTo: "media", filterOptions: { mimeType: { contains: "image/" } } };
      case "select": return { ...common, type: "select", options: node.options!, admin: { hidden: true } };
      case "checkbox": return { ...common, type: "checkbox" };
      case "number": return { ...common, type: "number", min: 0 };
      default: return {
        ...common, ...(node.kind === "textarea" ? { type: "textarea" as const } : { type: "text" as const }), localized: node.localized,
        ...(node.format ? { validate: (value: string | null | undefined) => {
          if (!value && !common.required) return true;
          if (node.format === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value ?? "") || "Use a valid email address.";
          if (node.format === "phone") return /^\+?[0-9 ()-]{7,25}$/.test(value ?? "") || "Use a valid telephone number.";
          return isSafeEditorialLink(value) || "Use a local path, HTTPS, telephone or email link.";
        } } : {}),
      };
    }
  });
}

export const PageEditors: GlobalConfig[] = pageEditorKeys.toSorted((a, b) => pageEditorDefinitions[a].label.localeCompare(pageEditorDefinitions[b].label)).map((key) => {
  const definition = pageEditorDefinitions[key];
  const prefix = definition.dbName;
  return {
    slug: pageEditorSlug(key), dbName: prefix, label: definition.label,
    access: { read: authenticated, readVersions: authenticated, update: updateDraftsOrManagePublishedContent },
    admin: {
      group: "Page text and images",
      description: (key === "web-story-archive" ? "Web Stories is English-only: choose English to edit the public introduction. " : "Edit English or Japanese. ") + "Save Draft, Preview, then Publish. Keep shared page content published during normal editing. Text translations are independent; images and item order are shared. Profiles, properties, posts and venues remain in their own collections.",
      preview: (_doc, { locale }) => getPreviewUrl(key === "web-story-archive" ? definition.path : localizedPath(definition.path.split("?")[0], locale as Locale) + (definition.path.includes("?") ? `?${definition.path.split("?")[1]}` : "")),
    },
    fields: [{ type: "tabs", tabs: Object.entries(definition.fields).toSorted(([a], [b]) => Number(a === "metadata") - Number(b === "metadata")).map(([name, node]) => ({ label: editorLabel(name), fields: fieldsFor({ [name]: node }) })) }],
    hooks: {
      beforeValidate: [({ data, originalDoc }) => {
        if (data?._status === "published") {
          const errors = validatePageEditorContent(definition.fields, mergePageEditorUpdate(originalDoc ?? {}, data));
          if (errors.length) throw new APIError(errors.join(" "), 400);
        }
        return data;
      }],
      beforeChange: [requireAdministratorToPublishGlobal],
      beforeOperation: [requireAdministratorToRestoreGlobalVersion],
      afterChange: [requireEditorTranslations, revalidatePageEditor(key)],
    },
    versions: { drafts: true, max: 20 },
  };
});
