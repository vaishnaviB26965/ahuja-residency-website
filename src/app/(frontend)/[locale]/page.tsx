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
import { HomeHero } from "./_components/home/HomeHero";
import { HomeHospitalityServices } from "./_components/home/HomeHospitalityServices";
import { HomeIntroduction } from "./_components/home/HomeIntroduction";
import { HomeProperties } from "./_components/home/HomeProperties";
import { HomeStayFeatures } from "./_components/home/HomeStayFeatures";
import { HomeStayOverview } from "./_components/home/HomeStayOverview";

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

  const t = await getTranslations({ locale, namespace: "site" });

  return getLocalizedPageMetadata({
    locale,
    metadata: {
      description: t("description"),
      title: t("name"),
    },
    path: "/",
  });
}

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = getHomeContent(locale);
  const listingsContent = getPropertyListingsContent(locale);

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
      <main className="home-design-system home-typography" id="main-content">
        <HomeHero content={content.hero} />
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
