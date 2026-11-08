import { mapCmsMedia } from "@/cms/media-data";
import { queryHomepage } from "@/cms/queries/homepage";
import { queryResourcePage } from "@/cms/queries/resource-pages";
import { querySiteSettings } from "@/cms/queries/site-settings";
import { getHomeContent } from "@/content/home";
import { getPropertyListingsContent } from "@/content/property-listings";
import { getPropertySearchContent } from "@/content/property-search";
import { isLocale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { siteOrigin } from "@/i18n/public-urls.mjs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MobileStayActions } from "./_components/MobileStayActions";

import { StructuredData } from "./_components/StructuredData";
import { HomeHero } from "./_components/home/HomeHero";
import { HomeSearch } from "./_components/home/HomeSearch";
import { HomeNewEditorial } from "./_components/home/HomeNewEditorial";
import { HomeNewTrust } from "./_components/home/HomeNewTrust";
import { HomeProperties } from "./_components/home/HomeProperties";
import "./_components/home/home-new.css";

type HomeProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: HomeProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const settings = await querySiteSettings(locale);

  const metadata = getLocalizedPageMetadata({
    locale,
    metadata: {
      description: settings.defaultDescription,
      title: settings.defaultTitle,
    },
    path: "/",
  });

  return metadata;
}

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const [content, settings, listingsContent, searchContent] = await Promise.all(
    [
      getHomeContent(locale),
      querySiteSettings(locale),
      getPropertyListingsContent(locale),
      getPropertySearchContent(locale),
    ],
  );

  const [homepage, faqPage] = await Promise.all([
    queryHomepage(locale),
    queryResourcePage(locale, "faqs"),
  ]);
  const redesignContent = homepage.content;
  const redesignMedia = homepage.media;
  const faqGroups =
    faqPage?.pageKey === "faqs"
      ? (faqPage.redesignFaqGroups ?? faqPage.faqGroups).map((group) => ({
          ...group,
          items: group.items.slice(0, 3),
        }))
      : [];

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@id": `${siteOrigin}/#organization`,
          "@type": "Organization",
          logo: settings.primaryLogo
            ? mapCmsMedia(settings.primaryLogo, "Primary logo").url
            : "/brand/ahuja-residences-logo.svg",
          name: settings.displayName,
          legalName: settings.legalName,
          url: `${siteOrigin}/`,
        }}
      />
      <main
        className="home-design-system home-typography home-design-new"
        id="main-content"
      >
        <>
          <HomeHero content={redesignContent.hero} />
          <HomeSearch
            content={{
              ...content.introduction.search,
              ...searchContent.redesign.search,
            }}

            locale={locale}
            locationLabels={listingsContent.cities}
          />
          <HomeNewEditorial
            content={redesignContent}
            introduction={redesignContent.story.description}
            media={redesignMedia}
          />
          <HomeProperties
            content={redesignContent.properties}
            locale={locale}
            locationLabels={listingsContent.cities}
          />
          <HomeNewTrust
            content={redesignContent}
            faqGroups={faqGroups}
            media={redesignMedia}
          />
        </>
        <MobileStayActions />
      </main>
    </>
  );
}
