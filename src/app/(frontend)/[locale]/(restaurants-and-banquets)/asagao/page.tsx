import type { Metadata } from "next";
import { getAsagaoContent } from "@/content/asagao";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { CenteredIntroSection } from "../_components/CenteredIntroSection";
import { DiningContact } from "../_components/DiningContact";
import { FactsGrid } from "../_components/FactsGrid";
import {
  FeatureSections,
  type FeatureItem,
} from "../_components/FeatureSections";
import {
  LocationBand,
  LocationMapPanel,
} from "../_components/LocationSections";
import { VenuePageHero } from "../_components/VenuePageHero";

type AsagaoPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: AsagaoPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = getAsagaoContent(locale);

  return getLocalizedPageMetadata({ locale, metadata, path: "/asagao/" });
}

export default async function AsagaoPage({ params }: AsagaoPageProps) {
  const { locale } = await params;
  const content = getAsagaoContent(locale);
  const experienceFeature = {
    ...content.features.experience,
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 872,
      mobileImageHeight: 233,
      tabletHeight: 975,
      tabletImageHeight: 399,
      tabletImageWidth: 599,
    },
    tone: "sage",
  } satisfies FeatureItem;
  const menuFeature = {
    ...content.features.menu,
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 612,
      mobileImageHeight: 233,
      tabletHeight: 763,
      tabletImageHeight: 400,
      tabletImageWidth: 600,
    },
    imageSide: "right",
    tone: "blue",
  } satisfies FeatureItem;
  const atmosphereFeature = {
    ...content.features.atmosphere,
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 694,
      mobileImageHeight: 233,
      tabletHeight: 790,
      tabletImageHeight: 400,
      tabletImageWidth: 600,
    },
    tone: "sage",
  } satisfies FeatureItem;

  return (
    <main id="main-content">
      <VenuePageHero
        image={content.hero.image}
        style="dining"
        title={content.hero.title}
      />
      <CenteredIntroSection
        eyebrow={content.introduction.eyebrow}
        heights={{ desktop: 192, mobile: 240, tablet: 204 }}
        id="asagao-introduction-title"
        title={content.introduction.title}
      >
        <p>{content.introduction.description}</p>
      </CenteredIntroSection>
      <FeatureSections
        idPrefix="asagao-feature"
        items={[experienceFeature, menuFeature]}
        mobileGap
      />
      <FactsGrid
        facts={content.facts.items}
        id="asagao-offerings-title"
        title={content.facts.title}
      />
      <FeatureSections
        idPrefix="asagao-atmosphere"
        items={[atmosphereFeature]}
      />
      <LocationBand
        id="asagao-location-title"
        image={content.location.image}
        title={content.location.title}
      />
      <LocationMapPanel
        linkLabel={content.location.map.label}
        mapHref={content.location.map.href}
        title={content.location.map.title}
      />
      <DiningContact
        contactLabel={content.contact.contactLabel}
        copy={content.contact.copy}
        expertLabel={content.contact.expertLabel}
        imageAlt={content.contact.imageAlt}
        mobileHeight={795}
        overline={content.contact.overline}
        phone={content.contact.phone}
        phoneHref={content.contact.href}
        tabletHeight={722}
        title={content.contact.title}
      />
    </main>
  );
}
