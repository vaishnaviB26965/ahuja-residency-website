import type { Locale } from "./locales";

export type LocalizedShape<Value> = Value extends string
  ? string
  : Value extends readonly (infer Item)[]
    ? LocalizedShape<Item>[]
    : Value extends object
      ? { [Key in keyof Value]: LocalizedShape<Value[Key]> }
      : Value;

export type LocalizedContent<Value> = Record<Locale, Value>;

export function getLocalizedContent<Value>(
  content: LocalizedContent<Value>,
  locale: Locale,
) {
  return content[locale];
}
