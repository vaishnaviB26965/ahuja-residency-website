import { mapCmsMedia } from "./media-data.ts";
import type { EditorNode } from "./page-editor-schema.ts";
import type { Media } from "../payload-types.ts";
import { hasEditorValue } from "./page-editor-validation.ts";

export function mapPageEditorNode(node: EditorNode, value: unknown): unknown {
  if (node.optional && ["group", "array"].includes(node.kind) && !hasEditorValue(value)) return undefined;
  if (value == null) {
    if (node.nullable) return null;
    if (node.optional) return undefined;
    throw new Error("Published page content has a missing required field.");
  }
  if (node.kind === "image") return mapCmsMedia(value as Media, "Page image").url;
  if (node.kind === "group") {
    const source = value as Record<string, unknown>;
    return Object.fromEntries(Object.entries(node.fields!).flatMap(([key, field]) => {
      const mapped = mapPageEditorNode(field, source[field.storageName ?? key]);
      return mapped === undefined ? [] : [[key, mapped]];
    }));
  }
  if (node.kind === "array") return (value as Record<string, unknown>[]).map(item => mapPageEditorNode(node.item!, node.item!.kind === "group" ? item : item.value));
  return value;
}

