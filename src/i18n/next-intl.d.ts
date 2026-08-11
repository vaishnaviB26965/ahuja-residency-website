import type englishMessages from "../../messages/en.json";

import type { Locale } from "./locales";

declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof englishMessages;
  }
}
