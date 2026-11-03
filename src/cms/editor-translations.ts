import type { Field } from "payload";

function filled(value: unknown) {
  return value != null && (typeof value !== "string" || value.trim().length > 0);
}

/** Fixed editors localize leaves; shared rows must have complete public copy. */
export function missingEditorTranslations(fields: readonly Field[], data: Record<string, unknown>, locales: readonly string[]) {
  const missing: string[] = [];
  function visit(fields: readonly Field[], record: Record<string, unknown>, path: string) {
    for (const field of fields) {
      if (field.type === "tabs") {
        for (const tab of field.tabs) visit(tab.fields, "name" in tab && tab.name ? record[tab.name] as Record<string, unknown> ?? {} : record, path);
        continue;
      }
      if (!("name" in field) || !field.name) {
        if ("fields" in field) visit(field.fields, record, path);
        continue;
      }
      const value = record[field.name];
      const label = typeof field.label === "string" ? field.label : field.name;
      const location = path ? `${path} / ${label}` : label;
      if ("localized" in field && field.localized) {
        const translations = (value ?? {}) as Record<string, unknown>;
        if (("required" in field && field.required) || locales.some(locale => filled(translations[locale]))) {
          for (const locale of locales) if (!filled(translations[locale])) missing.push(`${locale}: ${location}`);
        }
      } else if (field.type === "array" && Array.isArray(value)) {
        value.forEach((row, index) => visit(field.fields, row, `${location} ${index + 1}`));
      } else if ("fields" in field) {
        visit(field.fields, (value ?? {}) as Record<string, unknown>, location);
      }
    }
  }
  visit(fields, data, "");
  return missing;
}
