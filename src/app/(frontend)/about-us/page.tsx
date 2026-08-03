import type { Metadata } from "next";
import { ContactCta } from "../_components/ContactCta";
import { PageHero } from "../_components/PageHero";
import { AboutDirectors } from "./_components/AboutDirectors";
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
      <PageHero
        heightClassName="h-[320px]"
        image="https://ahujaresidences.com/wp-content/uploads/2025/04/Copy-of-3.6-scaled.webp"
        overlayClassName="bg-black/20"
        title="About Us"
        titleClassName="text-[2rem] sm:text-[2.25rem]"
        titleOffsetClassName=""
      />
      <AboutIntroduction />
      <AboutOfferings />
      <AboutPromise />
      <AboutValues />
      <AboutDirectors />
      <AboutTeam />
      <ContactCta />
    </main>
  );
}
