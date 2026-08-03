import { HomeBlog } from "./_components/home/HomeBlog";
import { HomeContact } from "./_components/home/HomeContact";
import { HomeFaqs } from "./_components/home/HomeFaqs";
import { HomeHero } from "./_components/home/HomeHero";
import { HomeHospitalityServices } from "./_components/home/HomeHospitalityServices";
import { HomeIntroduction } from "./_components/home/HomeIntroduction";
import { HomeProperties } from "./_components/home/HomeProperties";
import { HomeStayFeatures } from "./_components/home/HomeStayFeatures";
import { HomeStayOverview } from "./_components/home/HomeStayOverview";

export default function Home() {
  return (
    <main id="main-content">
      <HomeHero />
      <HomeIntroduction />
      <HomeStayOverview />
      <HomeStayFeatures />
      <HomeProperties />
      <HomeHospitalityServices />
      <HomeFaqs />
      <HomeBlog />
      <HomeContact />
    </main>
  );
}
