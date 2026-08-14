import type { Locale } from "@/i18n/locales";
import { getHomeContent } from "@/content/home";
import { ContactCta } from "./_components/ContactCta";
import { HomeBlog } from "./_components/home/HomeBlog";
import { HomeFaqs } from "./_components/home/HomeFaqs";
import { HomeHero } from "./_components/home/HomeHero";
import { HomeHospitalityServices } from "./_components/home/HomeHospitalityServices";
import { HomeIntroduction } from "./_components/home/HomeIntroduction";
import { HomeProperties } from "./_components/home/HomeProperties";
import { HomeStayFeatures } from "./_components/home/HomeStayFeatures";
import { HomeStayOverview } from "./_components/home/HomeStayOverview";

type HomeProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;
  const content = getHomeContent(locale);

  return (
    <main id="main-content">
      <HomeHero content={content.hero} />
      <HomeIntroduction locale={locale} />
      <HomeStayOverview />
      <HomeStayFeatures />
      <HomeProperties />
      <HomeHospitalityServices />
      <HomeFaqs />
      <HomeBlog />
      <ContactCta />
    </main>
  );
}
