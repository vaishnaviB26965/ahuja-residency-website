export const locales = ["en", "ja"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const publicLocales: readonly Locale[] = locales;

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
