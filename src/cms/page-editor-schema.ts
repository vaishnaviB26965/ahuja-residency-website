import definitions from "./page-editor-definitions.json" with { type: "json" };

/** Fixed fields for the existing templates, not an editor-controlled layout. */
export type EditorNode = {
  kind: "group" | "array" | "text" | "textarea" | "image" | "number" | "checkbox" | "select";
  fields?: Record<string, EditorNode>;
  item?: EditorNode;
  min?: number;
  max?: number;
  options?: string[];
  localized?: boolean;
  optional?: boolean;
  variants?: string[][];
  nullable?: boolean;
  format?: string;
  storageName?: string;
  dbName?: string;
};
export type PageEditorKey = keyof typeof definitions;
export const pageEditorDefinitions = definitions as Record<PageEditorKey, {
  label: string;
  path: string;
  dbName: string;
  fields: Record<string, EditorNode>;
}>;
export const pageEditorKeys = Object.keys(definitions) as PageEditorKey[];
export const pageEditorTag = (key: PageEditorKey) => `page-copy:${key}`;
export const pageEditorSlug = (key: PageEditorKey) => `copy-${key}` as const;

export function editorLabel(name: string) {
  const labels: Record<string, string> = {
    redesign: "Page content", hero: "Banner", metadata: "Search and sharing",
    href: "Link destination", imageAlt: "Image description", alt: "Image description",
    venueKey: "Venue reference", imageKey: "Venue image selection", id: "Template reference",
    sharedImages: "Shared contact images", historyImage: "History photograph",
    ariaLabel: "Accessible label", phoneDisplay: "Displayed phone number", phone: "Telephone number",
  };
  return labels[name] ?? name.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, c => c.toUpperCase());
}

export function isSafeEditorialLink(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return false;
  if (/[\x00-\x20\\]/.test(value)) return false;
  // Retain the existing sister-company destination until its operator changes it.
  if (value === "http://ahujarentals.com/") return true;
  if (/^\/(?!\/)/.test(value) || /^#[a-zA-Z0-9_-]+$/.test(value)) return true;
  try {
    return ["https:", "tel:", "mailto:"].includes(new URL(value).protocol);
  } catch { return false; }
}
