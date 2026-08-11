import { defineRouting } from "next-intl/routing";

import { defaultLocale, locales } from "./locales";

export const routing = defineRouting({
  alternateLinks: false,
  defaultLocale,
  localeCookie: false,
  localeDetection: false,
  localePrefix: "as-needed",
  locales,
});
