import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VenueEnquiryForm } from "@/enquiries/VenueEnquiryForm";
import { queryVenues } from "@/cms/queries/venues";
import { getVenueImage } from "@/cms/venue-data";
import { getAsagaoContent } from "@/content/asagao";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PageIntroNew } from "../../_components/PageIntroNew";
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
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: AsagaoPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = (await getAsagaoContent(locale));

  return getLocalizedPageMetadata({ locale, metadata, path: "/asagao/" });
}

export default async function AsagaoPage({
  params,
  searchParams,
}: AsagaoPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getAsagaoContent(locale));
  const review = resolveDesignReview(query.design);
  const design = review.enabled ? review.design : undefined;
  const venue =
    (await queryVenues(locale, [content.hero.venueKey]))[0] ?? notFound();
  const heroImage = getVenueImage(venue, content.hero.imageKey);
  const experienceImage = getVenueImage(
    venue,
    content.features.experience.imageKey,
  );
  const experienceFeature = {
    ...content.features.experience,
    alt: experienceImage.alt,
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
    image: experienceImage.url,
    tone: "sage",
  } satisfies FeatureItem;
  const menuImage = getVenueImage(venue, content.features.menu.imageKey);
  const menuFeature = {
    ...content.features.menu,
    alt: menuImage.alt,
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
    image: menuImage.url,
    tone: "blue",
  } satisfies FeatureItem;
  const atmosphereImage = getVenueImage(
    venue,
    content.features.atmosphere.imageKey,
  );
  const atmosphereFeature = {
    ...content.features.atmosphere,
    alt: atmosphereImage.alt,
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
    image: atmosphereImage.url,
    tone: "sage",
  } satisfies FeatureItem;

  return (
    <main
      className={design === "new" ? "pattern-page-new" : undefined}
      id="main-content"
    >
      {design === "new" ? (
        <PageIntroNew title={content.hero.title} />
      ) : (
        <VenuePageHero
          image={heroImage.url}
          style="dining"
          title={content.hero.title}
        />
      )}
      <CenteredIntroSection
        eyebrow={content.introduction.eyebrow}
        heights={{ desktop: 192, mobile: 240, tablet: 204 }}
        id="asagao-introduction-title"
        title={design === "new" ? undefined : content.introduction.title}
      >
        <p>{content.introduction.description}</p>
      </CenteredIntroSection>
      <FeatureSections
        design={design}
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
        design={design}
        idPrefix="asagao-atmosphere"
        items={[atmosphereFeature]}
      />
      <LocationBand
        id="asagao-location-title"
        image={getVenueImage(venue, content.location.imageKey).url}
        title={content.location.title}
      />
      <LocationMapPanel
        linkLabel={content.location.map.label}
        mapEmbedUrl={venue.property.mapEmbedUrl}
        mapHref={content.location.map.href}
        title={content.location.map.title}
      />
      <VenueEnquiryForm venues={[{ key: venue.key, label: `${venue.name} — ${venue.property.name}` }]} initialVenueKey={venue.key} />
      <DiningContact
        enquiryHref="#venue-enquiry"
        contactLabel={content.contact.contactLabel}
        copy={content.contact.copy}
        design={design}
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
