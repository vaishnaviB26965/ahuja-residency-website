import type { Metadata } from "next";
import { queryTeamMembers } from "@/cms/queries/team";
import { getAboutContent } from "@/content/about";
import { getContactContent } from "@/content/contact";
import { getHomeContent } from "@/content/home";
import { addDesignReviewToHref, resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { redirect } from "@/i18n/navigation";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { TeamPageNew } from "../about-us/_components/TeamPageNew";

type TeamPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({ params }: TeamPageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = (await getAboutContent(locale));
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

export default async function TeamPage({ params, searchParams }: TeamPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const review = resolveDesignReview(query.design);
  if (review.enabled && review.design === "current") {
    redirect({
      href: review.enabled
        ? addDesignReviewToHref("/about-us/#our_team", "current")
        : "/about-us/#our_team",
      locale,
    });
  }
  const [content, members, contact, home] = await Promise.all([
    getAboutContent(locale), queryTeamMembers(locale), getContactContent(locale), getHomeContent(locale),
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
