import { getContactContent } from "@/content/contact";
import { getManagedHousingContent } from "@/content/managed-housing";
import type { Metadata } from "next";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ManagedHousingPageNew } from "./_components/ManagedHousingPageNew";

type ManagedHousingPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: ManagedHousingPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = await getManagedHousingContent(locale);

  return getLocalizedPageMetadata({
    locale,
    metadata,
    path: "/managed-housing/",
  });
}

export default async function ManagedHousingPage({
  params,
}: ManagedHousingPageProps) {
  const { locale } = await params;
  const content = await getManagedHousingContent(locale);

  return (
    <ManagedHousingPageNew
      contact={(await getContactContent(locale)).hero}
      content={content.redesign}
    />
  );
}
