import Image from "next/image";
import { getRelatedPropertyListings } from "../../_data/propertyListings";
import { getPropertyIdentityFromPath, getPropertyPath } from "@/cms/property-routes";
import { queryVenues } from "@/cms/queries/venues";
import {
  indexVenues,
  resolveVenueReference,
  type VenueReference,
} from "@/cms/venue-data";
import {
  addDesignReviewToHref,
  type SiteDesign,
} from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { PageIntroNew } from "../../_components/PageIntroNew";
import { DiningContact } from "./DiningContact";
import { VenuePageHero } from "./VenuePageHero";

type VenueCard = {
  image: string;
  title: string;
};

type VenueCardSource = VenueCard | VenueReference;

type VenueGroup = {
  featuredCard: VenueCardSource;
  href: string;
  supportingCards: readonly VenueCardSource[];
  title?: string;
};

export type ResolvedVenueGroup = Omit<
  VenueGroup,
  "featuredCard" | "supportingCards"
> & {
  featuredCard: VenueCard;
  supportingCards: readonly VenueCard[];
};

type EventLocation = {
  description: string;
  eyebrow: string;
  groups: readonly VenueGroup[];
  heroTitle: string;
  image: string;
  title: string;
};

type DiningContactContent = {
  contactLabel: string;
  copy: string;
  expertLabel: string;
  href: string;
  imageAlt: string;
  overline: string;
  phone: string;
  title: string;
};

type FeaturedSide = "left" | "right";

export async function EventLocationPage({
  contact,
  design,
  exploreLabel,
  featuredSides,
  locale,
  location,
}: {
  contact: DiningContactContent;
  design?: SiteDesign;
  exploreLabel: string;
  featuredSides: readonly FeaturedSide[];
  locale: Locale;
  location: EventLocation;
}) {
  if (featuredSides.length !== location.groups.length) {
    throw new Error("Each event location group must have a featured-card side.");
  }

  const groups = await resolveEventLocationGroups(locale, location);

  return (
    <main
      className={design === "new" ? "pattern-page-new" : undefined}
      id="main-content"
    >
      {design === "new" ? (
        <PageIntroNew title={location.heroTitle} />
      ) : (
        <VenuePageHero
          image={location.image}
          style="location"
          title={location.heroTitle}
        />
      )}
      <section className="event-location-intro px-5 py-[55px] text-center sm:px-8 nav:px-[50px]">
        <div className="mx-auto max-w-[1340px]">
          <p className="font-display text-brand text-xl leading-tight nav:text-[1.375rem]">
            {location.eyebrow}
          </p>
          <h2 className="font-display text-brand mt-4 text-[1.875rem] leading-[1.08] font-normal uppercase nav:text-[2.5rem]">
            {location.title}
          </h2>
          <p className="mt-5 text-base leading-[1.7] text-black">
            {location.description}
          </p>
        </div>
      </section>
      <div className="event-location-groups px-5 pb-[70px] sm:px-8 nav:px-[50px]">
        {groups.map((group, index) => (
          <VenueGroupSection
            exploreLabel={exploreLabel}
            featuredSide={featuredSides[index]!}
            group={group}
            index={index}
            key={group.title ?? index}
            design={design}
          />
        ))}
      </div>
      <DiningContact
        contactLabel={contact.contactLabel}
        copy={contact.copy}
        design={design}
        expertLabel={contact.expertLabel}
        imageAlt={contact.imageAlt}
        mobileHeight={944}
        overline={contact.overline}
        phone={contact.phone}
        phoneHref={contact.href}
        tabletHeight={620}
        title={contact.title}
      />
    </main>
  );
}

export async function resolveEventLocationGroups(
  locale: Locale,
  location: EventLocation,
): Promise<ResolvedVenueGroup[]> {
  const sourceCards = location.groups.flatMap((group) => [
    group.featuredCard,
    ...group.supportingCards,
  ]);
  const propertyReferences = new Map(location.groups.flatMap(({ href }) => {
    const property = getPropertyIdentityFromPath(href);
    return property ? [[href, property] as const] : [];
  }));
  const [properties, venues] = await Promise.all([
    getRelatedPropertyListings(locale, [...propertyReferences.values()]),
    queryVenues(
      locale,
      sourceCards.flatMap((card) =>
        "venueKey" in card ? [card.venueKey] : [],
      ),
    ),
  ]);
  const activePropertyPaths = new Set(properties.map(getPropertyPath));
  const venueIndex = indexVenues(venues);

  return location.groups.flatMap((group) => {
    if (propertyReferences.has(group.href) && !activePropertyPaths.has(group.href)) return [];
    const featuredCard = resolveCard(group.featuredCard, venueIndex);
    if (!featuredCard) return [];

    return [
      {
        ...group,
        featuredCard,
        supportingCards: group.supportingCards.flatMap((card) => {
          const resolved = resolveCard(card, venueIndex);
          return resolved ? [resolved] : [];
        }),
      },
    ];
  });
}

function resolveCard(
  card: VenueCardSource,
  venues: ReturnType<typeof indexVenues>,
): VenueCard | null {
  if (!("venueKey" in card)) return card;
  const resolved = resolveVenueReference(venues, card);
  return resolved
    ? { image: resolved.image.url, title: resolved.venue.name }
    : null;
}

function VenueGroupSection({
  design,
  exploreLabel,
  featuredSide,
  group,
  index,
}: {
  design?: SiteDesign;
  exploreLabel: string;
  featuredSide: FeaturedSide;
  group: ResolvedVenueGroup;
  index: number;
}) {
  const titleId = group.title ? `venue-group-${index}` : undefined;
  const featuredLeft = featuredSide === "left";

  return (
    <section aria-labelledby={titleId} className={index === 0 ? "" : "mt-[70px]"}>
      {group.title ? (
        <h2
          className="font-display text-brand mb-10 text-center text-[1.875rem] leading-[1.1] font-normal nav:text-[2.5rem]"
          id={titleId}
        >
          {group.title}
        </h2>
      ) : null}
      <div
        className={`content-scroll-reveal mx-auto grid max-w-[1056px] gap-5 nav:items-stretch ${
          featuredLeft
            ? "nav:grid-cols-[528px_483px]"
            : "nav:grid-cols-[483px_528px]"
        }`}
      >
        <SupportingCards
          cards={group.supportingCards}
          className={featuredLeft ? "nav:order-2" : "nav:order-1"}
          design={design}
        />
        <VenueCardPanel
          card={group.featuredCard}
          className={`min-h-[340px] nav:min-h-[550px] ${
            featuredLeft ? "nav:order-1" : "nav:order-2"
          }`}
          exploreHref={group.href}
          exploreLabel={exploreLabel}
          design={design}
        />
      </div>
    </section>
  );
}

function SupportingCards({
  cards,
  className,
  design,
}: {
  cards: readonly VenueCard[];
  className: string;
  design?: SiteDesign;
}) {
  const hasThreeCards = cards.length === 3;

  return (
    <div
      className={`grid gap-5 ${className} ${
        hasThreeCards ? "nav:grid-cols-2" : "nav:grid-rows-2"
      }`}
    >
      {cards.map((card, index) => (
        <VenueCardPanel
          card={card}
          className={`min-h-[255px] ${
            hasThreeCards && index === 0
              ? "nav:col-span-2 nav:min-h-[275px]"
              : "nav:min-h-[255px]"
          }`}
          design={design}
          key={card.title}
        />
      ))}
    </div>
  );
}

function VenueCardPanel({
  card,
  className,
  design,
  exploreHref,
  exploreLabel,
}: {
  card: VenueCard;
  className: string;
  design?: SiteDesign;
  exploreHref?: string;
  exploreLabel?: string;
}) {
  return (
    <article
      className={`relative isolate flex overflow-hidden ${design === "new" ? "rounded-none" : "rounded-[25px]"} ${className}`}
    >
      <Image
        alt=""
        aria-hidden="true"
        className="-z-20 object-cover"
        fill
        sizes="(min-width: 1024px) 528px, calc(100vw - 40px)"
        src={card.image}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/35" />
      <div className="flex w-full flex-col items-start justify-end p-5 nav:p-[25px]">
        <h3 className="font-display order-2 text-[1.875rem] leading-[1.05] font-normal text-white nav:text-[2.125rem]">
          {card.title}
        </h3>
        {exploreHref && exploreLabel ? (
          <Link
            className="font-display bg-brand order-1 mb-5 inline-flex min-h-[50px] items-center justify-center rounded-full px-[30px] text-sm uppercase text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            href={
              design
                ? addDesignReviewToHref(exploreHref, design)
                : exploreHref
            }
          >
            {exploreLabel}
          </Link>
        ) : null}
      </div>
    </article>
  );
}
