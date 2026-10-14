import { MobileStayActions } from "./_components/MobileStayActions";
import { queryResourcePage } from "@/cms/queries/resource-pages";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { isLocale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { siteName, siteOrigin } from "@/i18n/public-urls.mjs";
import { notFound } from "next/navigation";
import { getHomeContent } from "@/content/home";
import { getHomeRedesignContent } from "@/content/home-redesign";
import { getPropertyListingsContent } from "@/content/property-listings";
import { getPropertySearchContent } from "@/content/property-search";
import { resolveDesignReview } from "@/design-review";
import { ContactCta } from "./_components/ContactCta";
import { StructuredData } from "./_components/StructuredData";
import { HomeBlog } from "./_components/home/HomeBlog";
import { HomeFaqs } from "./_components/home/HomeFaqs";
import { HomeHero } from "./_components/home/HomeHero";
import { HomeHospitalityServices } from "./_components/home/HomeHospitalityServices";
import {
  HomeIntroduction,
  HomeSearch,
} from "./_components/home/HomeIntroduction";
import { HomeNewEditorial } from "./_components/home/HomeNewEditorial";
import { HomeNewTrust } from "./_components/home/HomeNewTrust";
import { HomeProperties } from "./_components/home/HomeProperties";
import { HomeStayFeatures } from "./_components/home/HomeStayFeatures";
import { HomeStayOverview } from "./_components/home/HomeStayOverview";
import { getHomeRedesignMedia } from "./_data/homeRedesignMedia";
import "./_components/home/home-new.css";

type HomeProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

const newDesign = "new" as const;

export async function generateMetadata({
  params,
  searchParams,
}: HomeProps): Promise<Metadata> {
  const [{ locale }, query] = await Promise.all([params, searchParams]);

  if (!isLocale(locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "site" });
  const review = resolveDesignReview(query.design);

  const metadata = getLocalizedPageMetadata({
    locale,
    metadata: {
      description: t("description"),
      title: t("name"),
    },
    path: "/",
  });

  if (!review.enabled) {
    return metadata;
  }

  return {
    ...metadata,
    robots: { follow: false, index: false },
  };
}

export default async function Home({ params, searchParams }: HomeProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);

  if (!isLocale(locale)) {
    notFound();
  }

  const content = getHomeContent(locale);
  const redesignContent = getHomeRedesignContent(locale);
  const listingsContent = getPropertyListingsContent(locale);
  const review = resolveDesignReview(query.design);
  const usesNewDesign = review.design === newDesign;
  const [redesignMedia, faqPage] = usesNewDesign
    ? await Promise.all([getHomeRedesignMedia(locale), queryResourcePage(locale, "faqs")])
    : [undefined, undefined];
  const faqGroups = faqPage?.pageKey === "faqs"
    ? (faqPage.redesignFaqGroups ?? faqPage.faqGroups).map(group => ({ ...group, items: group.items.slice(0, 3) }))
    : [];

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@id": `${siteOrigin}/#organization`,
          "@type": "Organization",
          logo: `${siteOrigin}/wp-content/uploads/2025/01/ahija-new-white-logo.png`,
          name: siteName,
          url: `${siteOrigin}/`,
        }}
      />
      <main
        className={`home-design-system home-typography ${usesNewDesign ? "home-design-new" : ""}`}
        id="main-content"
      >
        {redesignMedia ? (
          <>
            <HomeHero
              content={redesignContent.hero}
              design={newDesign}
              imageOverride={redesignMedia.hero}
              key={newDesign}
            />
            <HomeSearch
              content={{
                ...content.introduction.search,
                ...getPropertySearchContent(locale).redesign.search,
              }}
              design={newDesign}
              locale={locale}
              locationLabels={listingsContent.cities}
            />
            <HomeNewEditorial
              content={redesignContent}
              introduction={content.introduction.description}
              media={redesignMedia}
            />
            <HomeProperties
              content={content.properties}
              locale={locale}
              locationLabels={listingsContent.cities}
              redesign={redesignContent.properties}
            />
            <HomeNewTrust
              content={redesignContent}
              faqGroups={faqGroups}
              media={redesignMedia}
            />
          </>
        ) : (
          <>
            <HomeHero
              content={content.hero}
              design={review.design}
              key={review.design}
            />
            <HomeIntroduction
              content={content.introduction}
              design={review.enabled ? review.design : undefined}
              locale={locale}
              locationLabels={listingsContent.cities}
            />
            <HomeStayOverview content={content.stayOverview} />
            <HomeStayFeatures content={content.stayFeatures} />
            <HomeProperties
              content={content.properties}
              locale={locale}
              locationLabels={listingsContent.cities}
            />
            <HomeHospitalityServices content={content.hospitalityServices} />
            <HomeFaqs content={content.faqs} />
            <HomeBlog content={content.blog} locale={locale} />
            <ContactCta
              contactLabel={content.contact.contactLabel}
              description={content.contact.description}
              expertLabel={content.contact.expertLabel}
              imageAlt={content.contact.imageAlt}
              overline={content.contact.overline}
              title={content.contact.title}
            />
          </>
        )}
        {usesNewDesign ? <MobileStayActions /> : null}
      </main>
    </>
  );
}
