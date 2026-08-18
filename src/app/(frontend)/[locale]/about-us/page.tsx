import type { Metadata } from "next";
import { getAboutContent } from "@/content/about";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ContactCta } from "../_components/ContactCta";
import { PageHero } from "../_components/PageHero";
import { AboutDirectors } from "./_components/AboutDirectors";
import { AboutIntroduction } from "./_components/AboutIntroduction";
import { AboutOfferings } from "./_components/AboutOfferings";
import { AboutPromise } from "./_components/AboutPromise";
import { AboutTeam } from "./_components/AboutTeam";
import { AboutValues } from "./_components/AboutValues";

type AboutUsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: AboutUsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = getAboutContent(locale);

  return getLocalizedPageMetadata({ locale, metadata, path: "/about-us/" });
}

export default async function AboutUsPage({ params }: AboutUsPageProps) {
  const { locale } = await params;
  const content = getAboutContent(locale);

  return (
    <main id="main-content">
      <PageHero
        heightClassName="h-[320px]"
        image="https://ahujaresidences.com/wp-content/uploads/2025/04/Copy-of-3.6-scaled.webp"
        overlayClassName="bg-black/20"
        title={content.hero.title}
        titleClassName="text-[2rem] sm:text-[2.25rem]"
        titleOffsetClassName=""
      />
      <AboutIntroduction content={content.introduction} locale={locale} />
      <AboutOfferings content={content.offerings} />
      <AboutPromise content={content.promise} />
      <AboutValues content={content.values} />
      <AboutDirectors content={content.directors} />
      <AboutTeam content={content.team} />
      <ContactCta
        contactLabel={content.contact.contactLabel}
        description={content.contact.description}
        expertLabel={content.contact.expertLabel}
        imageAlt={content.contact.imageAlt}
        overline={content.contact.overline}
        title={content.contact.title}
      />
    </main>
  );
}
