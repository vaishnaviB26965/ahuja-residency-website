export const locales = ["en", "ja"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// Flip this reviewed release gate only after every public route passes in both locales.
export const publicLocales: readonly Locale[] = [defaultLocale];

export const localeLabels: Record<Locale, string> = {
  en: "English",
  ja: "日本語",
};

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function isPublicLocale(value: string): value is Locale {
  return publicLocales.some((locale) => locale === value);
}
