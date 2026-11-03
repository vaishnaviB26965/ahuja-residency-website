import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Fragment } from "react";
import { queryVenues } from "@/cms/queries/venues";
import { indexVenues, resolveVenueReference } from "@/cms/venue-data";
import { getMeetingsContent } from "@/content/meetings";
import { getVenueCapacityContent } from "@/content/venue-capacity";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PageIntroNew } from "../../_components/PageIntroNew";
import { CapacityTable } from "../_components/CapacityTable";
import { DiningContact } from "../_components/DiningContact";
import {
  FeatureSections,
} from "../_components/FeatureSections";
import { VenuePageHero } from "../_components/VenuePageHero";

type MeetingsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

const locationPresentations = [
  {
    mobileGap: true,
    rooms: [
      {
        dimensions: {
          desktopHeight: 468,
          desktopImageHeight: 348,
          desktopImageWidth: 516,
          mobileHeight: 747,
          mobileImageHeight: 236,
          tabletHeight: 910,
          tabletImageHeight: 405,
          tabletImageWidth: 600,
        },
        tone: "sage",
      },
      {
        dimensions: {
          desktopHeight: 467,
          desktopImageHeight: 347,
          desktopImageWidth: 520,
          mobileHeight: 735,
          mobileImageHeight: 234,
          tabletHeight: 801,
          tabletImageHeight: 297,
          tabletImageWidth: 444,
        },
        imageSide: "right",
        tone: "blue",
      },
      {
        dimensions: {
          desktopHeight: 464,
          desktopImageHeight: 344,
          desktopImageWidth: 516,
          mobileHeight: 734,
          mobileImageHeight: 233,
          tabletHeight: 905,
          tabletImageHeight: 400,
          tabletImageWidth: 600,
        },
        tone: "sage",
      },
      {
        dimensions: {
          desktopHeight: 469,
          desktopImageHeight: 349,
          desktopImageWidth: 524,
          mobileHeight: 764,
          mobileImageHeight: 233,
          tabletHeight: 905,
          tabletImageHeight: 400,
          tabletImageWidth: 600,
        },
        imageSide: "right",
        tone: "blue",
      },
    ],
    tabletHeadingHeight: 120,
  },
  {
    mobileGap: false,
    rooms: [
      {
        dimensions: {
          desktopHeight: 468,
          desktopImageHeight: 348,
          desktopImageWidth: 516,
          mobileHeight: 747,
          mobileImageHeight: 236,
          tabletHeight: 910,
          tabletImageHeight: 405,
          tabletImageWidth: 600,
        },
        tone: "sage",
      },
    ],
    tabletHeadingHeight: 122,
  },
  {
    mobileGap: false,
    rooms: [
      {
        dimensions: {
          desktopHeight: 468,
          desktopImageHeight: 348,
          desktopImageWidth: 516,
          mobileHeight: 747,
          mobileImageHeight: 236,
          tabletHeight: 910,
          tabletImageHeight: 405,
          tabletImageWidth: 600,
        },
        imageSide: "right",
        tone: "blue",
      },
    ],
    tabletHeadingHeight: 144,
  },
] as const;

export async function generateMetadata({
  params,
}: MeetingsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getMeetingsContent(locale)).metadata,
    path: "/meetings/",
  });
}

export default async function MeetingsPage({
  params,
  searchParams,
}: MeetingsPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getMeetingsContent(locale));
  const review = resolveDesignReview(query.design);
  const design = review.enabled ? review.design : undefined;
  const capacityContent = (await getVenueCapacityContent(locale));
  const venueIndex = indexVenues(
    await queryVenues(locale, [
      ...content.locations.flatMap(({ rooms }) =>
        rooms.map(({ venueKey }) => venueKey),
      ),
      ...capacityContent.rows.map(({ venueKey }) => venueKey),
    ]),
  );
  const locations = content.locations.flatMap((location, locationIndex) => {
    const presentation = locationPresentations[locationIndex]!;
    const rooms = location.rooms.flatMap((reference, roomIndex) => {
      const resolved = resolveVenueReference(venueIndex, reference);
      if (!resolved) return [];

      return [
        {
          alt: resolved.image.alt,
          description: [resolved.venue.summary],
          details: reference.details,
          eyebrow: reference.eyebrow,
          image: resolved.image.url,
          link: reference.link,
          title: resolved.venue.name,
          ...presentation.rooms[roomIndex]!,
        },
      ];
    });

    return rooms.length === 0 ? [] : [{ location, presentation, rooms }];
  });
  const visibleCapacityContent = {
    ...capacityContent,
    rows: capacityContent.rows.filter(({ venueKey }) =>
      venueIndex.has(venueKey),
    ),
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
          style="meeting"
          title={content.hero.title}
        />
      )}
      <MeetingsIntroduction
        description={content.introduction.description}
        title={content.introduction.title}
      />
      {locations.map(({ location, presentation, rooms }) => {
        return (
          <Fragment key={location.id}>
            <MeetingLocationHeading
              id={`${location.id}-meeting-rooms-title`}
              tabletHeight={presentation.tabletHeadingHeight}
              title={location.title}
            />
            <FeatureSections
              design={design}
              idPrefix={`${location.id}-meeting-room`}
              items={rooms}
              mobileGap={presentation.mobileGap}
              variant="meeting"
            />
          </Fragment>
        );
      })}
      <CapacityTable
        compactMobileTitle
        content={visibleCapacityContent}
        locale={locale}
        redesign={design === "new"}
      />
      <DiningContact
        contactLabel={content.contact.contactLabel}
        copy={content.contact.copy}
        design={design}
        expertLabel={content.contact.expertLabel}
        imageAlt={content.contact.imageAlt}
        mobileHeight={744}
        overline={content.contact.overline}
        phone={content.contact.phone}
        phoneHref={content.contact.href}
        tabletHeight={644}
        title={content.contact.title}
      />
    </main>
  );
}

function MeetingsIntroduction({
  description,
  title,
}: {
  description: string;
  title: string;
}) {
  return (
    <section
      aria-labelledby="meetings-introduction-title"
      className="meetings-introduction mt-[50px] min-h-[388px] px-5 pt-[50px] text-center sm:min-h-[245px] nav:min-h-[176px] nav:px-[50px]"
    >
      <h2
        className="font-display text-brand text-[1.875rem] leading-none font-normal uppercase nav:text-[2.5rem]"
        id="meetings-introduction-title"
      >
        {title}
      </h2>
      <p className="mx-auto mt-5 max-w-[1340px] text-base leading-[1.7] text-black">
        {description}
      </p>
    </section>
  );
}

function MeetingLocationHeading({
  id,
  tabletHeight,
  title,
}: {
  id: string;
  tabletHeight: number;
  title: string;
}) {
  const dimensions = {
    "--meeting-heading-tablet-height": `${tabletHeight}px`,
  } as CSSProperties;

  return (
    <section
      aria-labelledby={id}
      className="meeting-location-heading mt-[50px] flex h-[186px] items-end justify-center px-5 text-center sm:h-[var(--meeting-heading-tablet-height)] nav:h-[122px] nav:px-10"
      style={dimensions}
    >
      <h2
        className="font-display text-brand text-[1.875rem] leading-none font-normal uppercase nav:text-[2.5rem]"
        id={id}
      >
        {title}
      </h2>
    </section>
  );
}
