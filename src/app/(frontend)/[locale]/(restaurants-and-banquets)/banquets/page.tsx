import type { Metadata } from "next";
import { VenueEnquiryForm } from "@/enquiries/VenueEnquiryForm";
import { getVenueDisplayName } from "@/cms/venue-data";
import { queryVenues } from "@/cms/queries/venues";
import { indexVenues, resolveVenueReference } from "@/cms/venue-data";
import { getBanquetsContent } from "@/content/banquets";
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

type BanquetsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[]; venue?: string | string[] }>;
};

const venuePresentations = [
  {
    dimensions: {
      desktopHeight: 439,
      desktopImageHeight: 319,
      desktopImageWidth: 516,
      mobileHeight: 755,
      mobileImageHeight: 216,
      tabletHeight: 958,
      tabletImageHeight: 426,
      tabletImageWidth: 688,
    },
    tone: "sage",
  },
  {
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 744,
      mobileImageHeight: 233,
      tabletHeight: 963,
      tabletImageHeight: 459,
      tabletImageWidth: 688,
    },
    imageSide: "right",
    tone: "blue",
  },
  {
    dimensions: {
      desktopHeight: 464,
      desktopImageHeight: 344,
      desktopImageWidth: 516,
      mobileHeight: 744,
      mobileImageHeight: 233,
      tabletHeight: 963,
      tabletImageHeight: 459,
      tabletImageWidth: 688,
    },
    tone: "sage",
  },
  {
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 744,
      mobileImageHeight: 233,
      tabletHeight: 963,
      tabletImageHeight: 459,
      tabletImageWidth: 688,
    },
    imageSide: "right",
    tone: "blue",
  },
] as const;

export async function generateMetadata({
  params,
}: BanquetsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getBanquetsContent(locale)).metadata,
    path: "/banquets/",
  });
}

export default async function BanquetsPage({
  params,
  searchParams,
}: BanquetsPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getBanquetsContent(locale));
  const review = resolveDesignReview(query.design);
  const design = review.enabled ? review.design : undefined;
  const capacityContent = (await getVenueCapacityContent(locale));
  const venueIndex = indexVenues(
    await queryVenues(locale, [
      ...content.venues.map(({ venueKey }) => venueKey),
      ...capacityContent.rows.map(({ venueKey }) => venueKey),
    ]),
  );
  const venues = content.venues.flatMap((reference, index) => {
    const resolved = resolveVenueReference(venueIndex, reference);
    if (!resolved) return [];

    return [
      {
        alt: resolved.image.alt,
        description: [resolved.venue.summary],
        details: reference.details,
        eyebrow: reference.eyebrow,
        image: resolved.image.url,
        link: { ...reference.link, href: `/banquets/?venue=${encodeURIComponent(resolved.venue.key)}#venue-enquiry` },
        title: resolved.venue.name,
        ...venuePresentations[index]!,
      },
    ];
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
          style="banquet"
          title={content.hero.title}
        />
      )}
      <BanquetsIntroduction content={content.introduction} />
      <FeatureSections
        design={design}
        idPrefix="banquet-venue"
        items={venues}
        mobileGap
        variant="banquet"
      />
      <CapacityTable
        content={visibleCapacityContent}
        locale={locale}
        redesign={design === "new"}
      />
      <VenueEnquiryForm banquetOnly key={typeof query.venue === "string" ? query.venue : ""}
        initialVenueKey={typeof query.venue === "string" ? query.venue : ""}
        venues={content.venues.flatMap(({ venueKey }) => {
          const venue = venueIndex.get(venueKey);
          return venue ? [{ key: venue.key, label: getVenueDisplayName(venue) }] : [];
        })} />
      <DiningContact
        enquiryHref="#venue-enquiry"
        contactLabel={content.contact.contactLabel}
        copy={content.contact.copy}
        design={design}
        expertLabel={content.contact.expertLabel}
        imageAlt={content.contact.imageAlt}
        mobileHeight={944}
        overline={content.contact.overline}
        phone={content.contact.phone}
        phoneHref={content.contact.href}
        tabletHeight={620}
        title={content.contact.title}
      />
    </main>
  );
}

function BanquetsIntroduction({
  content,
}: {
  content: Awaited<ReturnType<typeof getBanquetsContent>>["introduction"];
}) {
  return (
    <>
      <section
        aria-labelledby="banquets-introduction-title"
        className="banquets-introduction mt-[50px] h-[412px] px-5 text-center sm:h-[202px] nav:h-[182px] nav:px-[50px]"
      >
        <h2
          className="font-display text-brand pt-[10px] text-[2.5rem] leading-none font-normal"
          id="banquets-introduction-title"
        >
          {content.title}
        </h2>
        <div className="mx-auto mt-5 max-w-[1340px] space-y-4 text-base leading-[1.7] text-black">
          {content.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      <section
        aria-labelledby="banquet-halls-title"
        className="banquet-halls-heading mt-[50px] flex h-[250px] items-start justify-center px-5 pt-10 text-center sm:h-[100px] nav:h-[144px] nav:px-10"
      >
        <h2
          className="font-display text-brand text-[2.5rem] leading-none font-normal"
          id="banquet-halls-title"
        >
          {content.sectionTitle}
        </h2>
      </section>
    </>
  );
}
