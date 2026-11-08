import { queryTeamMembers } from "@/cms/queries/team";
import { getAboutContent } from "@/content/about";
import { getContactContent } from "@/content/contact";
import { getHomeContent } from "@/content/home";
import type { Metadata } from "next";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { TeamPageNew } from "../about-us/_components/TeamPageNew";

type TeamPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: TeamPageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = await getAboutContent(locale);
  return getLocalizedPageMetadata({
    locale,
    path: "/our-team/",
    metadata: {
      title: content.redesign.teamTitle,
      description: content.redesign.teamIntroduction,
      robots: { index: false, follow: false },
    },
  });
}

export default async function TeamPage({ params }: TeamPageProps) {
  const { locale } = await params;

  const [content, members, contact, home] = await Promise.all([
    getAboutContent(locale),
    queryTeamMembers(locale),
    getContactContent(locale),
    getHomeContent(locale),
  ]);
  return (
    <TeamPageNew
      content={content}
      members={members}
      contactDetails={contact.hero}
      hospitalityServices={home.hospitalityServices}
    />
  );
}
