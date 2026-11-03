import type { Metadata } from "next";
import {
  getRestaurantsBanquetContent,
  type RestaurantsBanquetContent,
} from "@/content/restaurants-banquet";
import { getVenueCapacityContent } from "@/content/venue-capacity";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { queryVenues } from "@/cms/queries/venues";
import { indexVenues } from "@/cms/venue-data";
import { DiningContact } from "../_components/DiningContact";
import {
  FeatureSections,
  withFeaturePresentations,
} from "../_components/FeatureSections";
import { ImageCardGrid } from "../_components/ImageCardGrid";
import { TestimonialCarousel } from "../_components/TestimonialCarousel";
import { VenuePageHero } from "../_components/VenuePageHero";
import { EventsPageNew } from "./_components/EventsPageNew";

type RestaurantsBanquetPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

const eventTypePresentations = [
  {
    dimensions: {
      desktopGap: 90,
      desktopHeight: 525,
      desktopImageHeight: 405,
      desktopImageWidth: 600,
      mobileHeight: 929,
      mobileImageHeight: 236,
      tabletHeight: 979,
      tabletImageHeight: 405,
      tabletImageWidth: 600,
    },
    tone: "sage",
  },
  {
    dimensions: {
      desktopGap: 90,
      desktopHeight: 480,
      desktopImageHeight: 325,
      desktopImageWidth: 488,
      mobileHeight: 927,
      mobileImageHeight: 234,
      tabletHeight: 871,
      tabletImageHeight: 297,
      tabletImageWidth: 444,
    },
    imageSide: "right",
    mobileImagePosition: "after",
    tone: "blue",
  },
  {
    dimensions: {
      desktopGap: 90,
      desktopHeight: 534,
      desktopImageHeight: 401,
      desktopImageWidth: 600,
      mobileHeight: 1015,
      mobileImageHeight: 234,
      tabletHeight: 1003,
      tabletImageHeight: 401,
      tabletImageWidth: 600,
    },
    tone: "sage",
  },
  {
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 899,
      mobileImageHeight: 233,
      tabletHeight: 975,
      tabletImageHeight: 400,
      tabletImageWidth: 600,
    },
    imageSide: "right",
    mobileImagePosition: "after",
    tone: "blue",
  },
] as const;

const venueLocationPresentations = [
  {
    dimensions: {
      desktopEndInset: 60,
      desktopGap: 80,
      desktopHeight: 647,
      desktopImageHeight: 527,
      desktopImageWidth: 600,
      mobileHeight: 771,
      mobileImageHeight: 261,
      mobileImageWidth: 298,
      tabletHeight: 734,
      tabletImageHeight: 261,
      tabletImageWidth: 298,
    },
    imageSide: "right",
    mobileImagePosition: "after",
    tone: "blue",
  },
  {
    dimensions: {
      desktopEndInset: 60,
      desktopGap: 80,
      desktopHeight: 520,
      desktopImageHeight: 400,
      desktopImageWidth: 600,
      mobileHeight: 736,
      mobileImageHeight: 198,
      mobileImageWidth: 298,
      tabletHeight: 672,
      tabletImageHeight: 198,
      tabletImageWidth: 298,
    },
    imageSide: "right",
    mobileImagePosition: "after",
    tone: "sage",
  },
  {
    dimensions: {
      desktopEndInset: 60,
      desktopGap: 80,
      desktopHeight: 520,
      desktopImageHeight: 400,
      desktopImageWidth: 600,
      mobileHeight: 708,
      mobileImageHeight: 198,
      mobileImageWidth: 298,
      tabletHeight: 671,
      tabletImageHeight: 198,
      tabletImageWidth: 298,
    },
    imageSide: "right",
    mobileImagePosition: "after",
    tone: "blue",
  },
] as const;

export async function generateMetadata({
  params,
}: RestaurantsBanquetPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getRestaurantsBanquetContent(locale)).metadata,
    path: "/restaurants-banquet/",
  });
}

export default async function RestaurantsBanquetsPage({
  params,
  searchParams,
}: RestaurantsBanquetPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getRestaurantsBanquetContent(locale));
  const review = resolveDesignReview(query.design);

  if (review.design === "new") {
    const capacityContent = (await getVenueCapacityContent(locale));
    const venueIndex = indexVenues(
      await queryVenues(
        locale,
        capacityContent.rows.map(({ venueKey }) => venueKey),
      ),
    );

    return (
      <EventsPageNew
        capacityContent={{
          ...capacityContent,
          rows: capacityContent.rows.filter(({ venueKey }) =>
            venueIndex.has(venueKey),
          ),
        }}
        content={content}
        locale={locale}
      />
    );
  }

  const eventTypes = withFeaturePresentations(
    content.eventTypes,
    eventTypePresentations,
  );
  const venueLocations = withFeaturePresentations(
    content.venueLocations,
    venueLocationPresentations,
  );

  return (
    <main id="main-content">
      <VenuePageHero
        image={content.hero.image}
        style="landing"
        title={content.hero.title}
      />
      <RestaurantsStory content={content.story} />
      <ImageCardGrid
        cards={content.primeLocations.cards}
        id="prime-locations-title"
        title={content.primeLocations.title}
      />
      <FeatureSections idPrefix="event-type" items={eventTypes} mobileGap />
      <TestimonialCarousel content={content.testimonials} />
      <FeatureSections
        idPrefix="venue-location"
        items={venueLocations}
        mobileGap
      />
      <div aria-hidden="true" className="h-5 sm:hidden" />
      <DiningContact
        contactLabel={content.contact.contactLabel}
        copy={content.contact.copy}
        expertLabel={content.contact.expertLabel}
        imageAlt={content.contact.imageAlt}
        mobileHeight={1071}
        overline={content.contact.overline}
        phone={content.contact.phone}
        phoneHref={content.contact.href}
        tabletHeight={698}
        title={content.contact.title}
      />
    </main>
  );
}

function RestaurantsStory({
  content,
}: {
  content: RestaurantsBanquetContent["story"];
}) {
  return (
    <section
      aria-labelledby="restaurants-story-title"
      className="mx-auto mt-[100px] h-[791px] px-5 sm:h-[908px] nav:mt-[50px] nav:h-[517px] nav:max-w-[1440px] nav:px-[50px]"
    >
      <h2 className="font-display text-brand text-center text-[1.875rem] leading-none font-normal">
        {content.overline}
      </h2>
      <div className="mt-[60px] nav:mt-10 nav:grid nav:grid-cols-2 nav:justify-between min-[1366px]:grid-cols-[600px_660px]">
        <div className="text-center nav:pt-[70px] nav:text-left">
          <h3
            className="font-display text-brand text-[1.875rem] leading-none font-normal uppercase"
            id="restaurants-story-title"
          >
            {content.title}
          </h3>
          <div className="mt-5 space-y-4 text-base leading-[1.7] text-black">
            {content.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <video
          aria-hidden="true"
          autoPlay
          className="mt-10 h-[197px] w-full object-cover nav:mt-0 nav:h-[371px] min-[1366px]:w-[660px]"
          loop
          muted
          playsInline
          preload="metadata"
        >
          <source src={content.url} type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
