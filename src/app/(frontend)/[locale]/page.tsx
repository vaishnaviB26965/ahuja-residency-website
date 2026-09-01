import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { isLocale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { siteName, siteOrigin } from "@/i18n/public-urls.mjs";
import { notFound } from "next/navigation";
import { getHomeContent } from "@/content/home";
import { getPropertyListingsContent } from "@/content/property-listings";
import { ContactCta } from "./_components/ContactCta";
import { StructuredData } from "./_components/StructuredData";
import { HomeBlog } from "./_components/home/HomeBlog";
import { HomeFaqs } from "./_components/home/HomeFaqs";
import { HomeDesignReviewToolbar } from "./_components/home/HomeDesignReviewToolbar";
import { HomeHero } from "./_components/home/HomeHero";
import { HomeHospitalityServices } from "./_components/home/HomeHospitalityServices";
import { HomeIntroduction } from "./_components/home/HomeIntroduction";
import { HomeProperties } from "./_components/home/HomeProperties";
import { HomeStayFeatures } from "./_components/home/HomeStayFeatures";
import { HomeStayOverview } from "./_components/home/HomeStayOverview";
import { resolveHomeDesign } from "./_components/home/home-design-review";

type HomeProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: HomeProps): Promise<Metadata> {
  const [{ locale }, query] = await Promise.all([params, searchParams]);

  if (!isLocale(locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "site" });
  const review = resolveHomeDesign(query.design);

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
  const listingsContent = getPropertyListingsContent(locale);
  const review = resolveHomeDesign(query.design);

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
      {review.enabled ? (
        <HomeDesignReviewToolbar design={review.design} locale={locale} />
      ) : null}
      <main className="home-design-system home-typography" id="main-content">
        <HomeHero content={content.hero} design={review.design} />
        <HomeIntroduction
          content={content.introduction}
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
      </main>
    </>
  );
}
