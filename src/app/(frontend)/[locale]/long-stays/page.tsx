import { permanentRedirect } from "next/navigation";

import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function LongStaysPage({ params }: Props) {
  const { locale } = await params;

  const destination = localizedPath("/service-apartments/", locale);
  permanentRedirect(destination);
}
