import type { Metadata } from "next";
import { queryVenues } from "@/cms/queries/venues";
import {
  getVenueDisplayName,
  getVenueImage,
  indexVenues,
} from "@/cms/venue-data";
import {
  getCafeBreezeContent,
  type CafeBreezeContent,
} from "@/content/cafe-breeze";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PageIntroNew } from "../../_components/PageIntroNew";
import { CenteredIntroSection } from "../_components/CenteredIntroSection";
import { DiningContact } from "../_components/DiningContact";
import {
  FeatureSections,
  type FeatureItem,
} from "../_components/FeatureSections";
import { VenuePageHero } from "../_components/VenuePageHero";

type CafeBreezePageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

const featurePresentations = [
  {
    dimensions: {
      desktopHeight: 570,
      desktopImageHeight: 450,
      desktopImageWidth: 524,
      mobileHeight: 967,
      mobileImageHeight: 200,
      tabletHeight: 992,
      tabletImageHeight: 350,
      tabletImageWidth: 600,
    },
    tabletImagePosition: "after",
    tone: "sage",
  },
  {
    dimensions: {
      desktopHeight: 599,
      desktopImageHeight: 400,
      desktopImageWidth: 524,
      mobileHeight: 945,
      mobileImageHeight: 200,
      tabletHeight: 1034,
      tabletImageHeight: 350,
      tabletImageWidth: 600,
    },
    imageSide: "right",
    tone: "blue",
  },
  {
    dimensions: {
      desktopHeight: 562,
      desktopImageHeight: 400,
      desktopImageWidth: 524,
      mobileHeight: 996,
      mobileImageHeight: 200,
      tabletHeight: 1024.5,
      tabletImageHeight: 350,
      tabletImageWidth: 600,
    },
    tabletImagePosition: "after",
    tone: "sage",
  },
  {
    dimensions: {
      desktopHeight: 520,
      desktopImageHeight: 400,
      desktopImageWidth: 524,
      mobileHeight: 912,
      mobileImageHeight: 200,
      tabletHeight: 936,
      tabletImageHeight: 350,
      tabletImageWidth: 600,
    },
    imageSide: "right",
    tone: "blue",
  },
] as const;

const menuPresentation = {
  dimensions: {
    desktopHeight: 469,
    desktopImageHeight: 349,
    desktopImageWidth: 524,
    mobileHeight: 713,
    mobileImageHeight: 233,
    tabletHeight: 850,
    tabletImageHeight: 386,
    tabletImageWidth: 580,
  },
  tone: "sage",
} as const;

export async function generateMetadata({
  params,
}: CafeBreezePageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: getCafeBreezeContent(locale).metadata,
    path: "/cafe-breeze/",
  });
}

export default async function CafeBreezePage({
  params,
  searchParams,
}: CafeBreezePageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = getCafeBreezeContent(locale);
  const review = resolveDesignReview(query.design);
  const design = review.enabled ? review.design : undefined;
  const venueIndex = indexVenues(
    await queryVenues(locale, [
      ...content.features.flatMap((feature) =>
        typeof feature.venueKey === "string" ? [feature.venueKey] : [],
      ),
      ...content.locationPanel.locations.map(({ venueKey }) => venueKey),
    ]),
  );
  const features: FeatureItem[] = [];
  content.features.forEach((feature, index) => {
    const presentation = featurePresentations[index]!;
    if (typeof feature.venueKey !== "string") {
      features.push({ ...feature, ...presentation });
      return;
    }

    const venue = venueIndex.get(feature.venueKey);
    if (!venue) return;
    const image = getVenueImage(venue, feature.imageKey);
    features.push({
      ...feature,
      alt: image.alt,
      image: image.url,
      title: getVenueDisplayName(venue),
      ...presentation,
    });
  });
  const menu: FeatureItem = {
    ...content.menu,
    ...menuPresentation,
  };

  return (
    <main
      className={design === "new" ? "pattern-page-new" : undefined}
      id="main-content"
    >
      {design === "new" ? (
        <PageIntroNew title={content.hero.title} />
      ) : (
        <VenuePageHero
          image={content.hero.image}
          style="dining"
          title={content.hero.title}
        />
      )}
      <CenteredIntroSection
        eyebrow={content.introduction.eyebrow}
        heights={{ desktop: 268, mobile: 281, tablet: 280 }}
        id="cafe-breeze-introduction-title"
        title={content.introduction.title}
      >
        <p>{content.introduction.description}</p>
      </CenteredIntroSection>
      <FeatureSections
        design={design}
        idPrefix="cafe-feature"
        items={features.slice(0, 1)}
      />
      <CenteredIntroSection
        eyebrow={content.locationsIntroduction.eyebrow}
        heights={{ desktop: 140, mobile: 150, tablet: 160 }}
        id="cafe-locations-title"
        spacing="compact"
        title={content.locationsIntroduction.title}
      >
        <p>{content.locationsIntroduction.description}</p>
      </CenteredIntroSection>
      <FeatureSections
        design={design}
        idPrefix="cafe-location"
        items={features.slice(1)}
        mobileGap
      />
      <div aria-hidden="true" className="h-10 sm:h-[50px] nav:hidden" />
      <FeatureSections design={design} idPrefix="cafe-menu" items={[menu]} />
      <div aria-hidden="true" className="hidden h-10 nav:block" />
      <CafeReservationNotice content={content.reservation} />
      <div aria-hidden="true" className="hidden h-10 nav:block" />
      <CafeLocationsPanel
        content={{
          ...content.locationPanel,
          locations: content.locationPanel.locations.flatMap((location) => {
            const venue = venueIndex.get(location.venueKey);
            return venue
              ? [{ ...location, title: getVenueDisplayName(venue) }]
              : [];
          }),
        }}
      />
      <DiningContact
        contactLabel={content.contact.contactLabel}
        copy={content.contact.copy}
        design={design}
        expertLabel={content.contact.expertLabel}
        imageAlt={content.contact.imageAlt}
        mobileHeight={714}
        overline={content.contact.overline}
        phone={content.contact.phone}
        phoneHref={content.contact.href}
        tabletHeight={652}
        title={content.contact.title}
      />
    </main>
  );
}

function CafeReservationNotice({
  content,
}: {
  content: CafeBreezeContent["reservation"];
}) {
  return (
    <section
      aria-labelledby="cafe-reservation-title"
      className="cafe-reservation-notice flex h-[691px] items-center justify-center px-5 text-center sm:h-[840px] nav:h-[610px] nav:px-[50px]"
    >
      <div className="max-w-2xl">
        <p className="font-display text-brand text-sm uppercase">
          {content.overline}
        </p>
        <h2
          className="font-display text-brand mt-4 text-[1.875rem] leading-none font-normal nav:text-[2.5rem]"
          id="cafe-reservation-title"
        >
          {content.title}
        </h2>
        <p className="mt-6 text-base leading-[1.7] text-black">{content.copy}</p>
        <a
          className="font-display bg-brand mt-8 inline-flex min-h-[56px] items-center justify-center rounded-[25px] px-10 text-sm uppercase text-white hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          href={content.href}
        >
          {content.label}
        </a>
      </div>
    </section>
  );
}

function CafeLocationsPanel({
  content,
}: {
  content: Omit<CafeBreezeContent["locationPanel"], "locations"> & {
    locations: readonly {
      address: string;
      href: string;
      title: string;
      venueKey: string;
    }[];
  };
}) {
  return (
    <section
      aria-label={content.ariaLabel}
      className="cafe-locations-panel h-[1238px] bg-panel-blue sm:h-[320px] nav:h-[426px]"
    >
      <div className="grid h-[278px] px-5 py-6 sm:h-[106px] sm:grid-cols-3 sm:gap-5 sm:px-10 sm:py-5 nav:px-[50px]">
        {content.locations.map((location) => (
          <div key={location.title}>
            <p className="font-display text-brand text-base leading-tight">
              {location.title}
            </p>
            <p className="mt-2 text-sm leading-5 text-black">
              {location.address}
            </p>
          </div>
        ))}
      </div>
      <div className="grid h-[960px] gap-5 px-5 pb-5 sm:h-[214px] sm:grid-cols-3 sm:px-10 nav:h-[320px] nav:px-[50px]">
        {content.locations.map((location) => (
          <a
            className="font-display text-brand flex h-[300px] items-center justify-center bg-white/55 px-8 text-center text-xl transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:h-[194px] nav:h-[300px]"
            href={location.href}
            key={location.href}
            rel="noreferrer"
            target="_blank"
          >
            {content.linkLabel.replace("{title}", location.title)}
          </a>
        ))}
      </div>
    </section>
  );
}
