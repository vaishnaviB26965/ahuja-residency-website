import type { Metadata } from "next";
import { StayContact } from "../_components/StayContact";
import { AboutDirectors } from "./_components/AboutDirectors";
import { AboutHero } from "./_components/AboutHero";
import { AboutIntroduction } from "./_components/AboutIntroduction";
import { AboutOfferings } from "./_components/AboutOfferings";
import { AboutPromise } from "./_components/AboutPromise";
import { AboutTeam } from "./_components/AboutTeam";
import { AboutValues } from "./_components/AboutValues";

export const metadata: Metadata = {
  title: "About Us | Ahuja Residences",
  description:
    "Learn how Ahuja Residences grew into a trusted Indian hospitality brand for boutique hotels, serviced apartments, and managed stays.",
};

export default function AboutUsPage() {
  return (
    <main id="main-content">
      <AboutHero />
      <AboutIntroduction />
      <AboutOfferings />
      <AboutPromise />
      <AboutValues />
      <AboutDirectors />
      <AboutTeam />
      <StayContact />
    </main>
  );
}
