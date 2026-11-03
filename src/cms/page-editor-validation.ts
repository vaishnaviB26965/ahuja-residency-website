import type { EditorNode } from "./page-editor-schema.ts";

export function hasEditorValue(value: unknown): boolean {
  if (value == null || (typeof value === "string" && !value.trim())) return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.entries(value).some(([key, child]) => key !== "id" && hasEditorValue(child));
  return true;
}

/** Preserve the existing templates' alternative image/venue card contracts. */
export function validatePageEditorContent(fields: Record<string, EditorNode>, data: Record<string, unknown>) {
  const errors: string[] = [];
  function visit(node: EditorNode, value: unknown, path: string) {
    if (!hasEditorValue(value)) {
      if (!node.optional && !node.nullable) errors.push(`Complete ${path}.`);
      return;
    }
    if (node.kind === "group") {
      const group = value as Record<string, unknown>;
      if (node.variants && !node.variants.some(keys => keys.every(key => hasEditorValue(group[node.fields![key]?.storageName ?? key])))) errors.push(`Complete one supported card in ${path}.`);
      for (const [key, field] of Object.entries(node.fields!)) visit(field, group[field.storageName ?? key], `${path} / ${key}`);
    }
    if (node.kind === "array") {
      if (!Array.isArray(value) || value.length < node.min! || value.length > node.max!) {
        errors.push(`Keep the required number of items in ${path}.`);
        return;
      }
      value.forEach((item, index) => visit(node.item!, node.item!.kind === "group" ? item : item.value, `${path} ${index + 1}`));
    }
  }
  for (const [key, node] of Object.entries(fields)) visit(node, data[key], key);
  return errors;
}

export function mergePageEditorUpdate(original: Record<string, unknown>, patch: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries({ ...original, ...patch }).map(([key, value]) => {
    const previous = original[key];
    return [key, value && previous && typeof value === "object" && typeof previous === "object" && !Array.isArray(value) && !Array.isArray(previous)
      ? mergePageEditorUpdate(previous as Record<string, unknown>, value as Record<string, unknown>) : value];
  }));
}
