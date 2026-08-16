import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { PropertyCityFilter } from "./PropertyCityFilter";

export type PropertyListingSource<City extends string = string> = {
  city: City;
  image: string;
  slug: string;
};

export type PropertyListing<City extends string = string> =
  PropertyListingSource<City> & {
    accessibleName?: string;
    title: string;
  };

type PropertyListingCopy = {
  accessibleName?: string;
  title: string;
};

export function localizePropertyListings<
  Listing extends PropertyListingSource,
>(
  listings: readonly Listing[],
  copyBySlug: Readonly<Record<string, PropertyListingCopy>>,
) {
  return listings.map((listing) => {
    const copy = copyBySlug[listing.slug];

    if (!copy) {
      throw new Error(`Localized property listing not found: ${listing.slug}`);
    }

    return { ...listing, ...copy };
  });
}

export function resolvePropertyCity<City extends string>(
  cities: readonly City[],
  parameter: string | string[] | undefined,
): City | undefined {
  const requestedCity = Array.isArray(parameter) ? parameter[0] : parameter;

  return requestedCity === undefined
    ? undefined
    : cities.find(
        (city) => city.toLowerCase() === requestedCity.toLowerCase(),
      );
}

export function PropertyListingCard({
  href,
  listing,
  eager,
  sizes = "(min-width: 60rem) 31vw, (min-width: 40rem) 44vw, 100vw",
}: {
  href: string;
  listing: PropertyListing;
  eager: boolean;
  sizes?: string;
}) {
  return (
    <article className="content-scroll-reveal sm:pl-[30px] [contain-intrinsic-block-size:auto_390px] [content-visibility:auto]">
      <Link
        aria-label={listing.accessibleName}
        className="group block bg-[#bbd5e9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        href={href}
      >
        <div className="relative h-[280px] overflow-hidden">
          <Image
            alt=""
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
            fill
            loading={eager ? "eager" : "lazy"}
            sizes={sizes}
            src={listing.image}
          />
        </div>
        <div className="px-[15px] pb-[15px]">
          <div className="pt-[25px] pb-[10px]">
            <h2 className="font-display mb-[10px] text-[22px] leading-[1.1] font-normal text-[#0d324d] nav:text-2xl">
              {listing.title}
            </h2>
          </div>
        </div>
      </Link>
    </article>
  );
}

export async function PropertyListings({
  activeCity,
  activeCityLabel,
  cities,
  cityPrompt,
  filterPlaceholder,
  hrefBase,
  listings,
  locale,
  title,
}: {
  activeCity?: string;
  activeCityLabel?: string;
  cities: readonly { label: string; value: string }[];
  cityPrompt: string;
  filterPlaceholder: string;
  hrefBase: string;
  listings: readonly PropertyListing[];
  locale: Locale;
  title: string;
}) {
  const t = await getTranslations({ locale, namespace: "propertyListings" });
  const cityLabelId = `${hrefBase.slice(1).replaceAll("/", "-")}-city-label`;

  return (
    <main id="main-content">
      <section className="relative flex h-[146px] justify-center overflow-hidden bg-[#222] pt-[50px] nav:h-[263px] nav:pt-[100px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-[#134779] to-[rgba(34,34,34,0.99)]"
        />
        <h1 className="font-display relative text-center text-[30px] leading-[1.2] font-normal text-rule nav:text-[40px]">
          {activeCityLabel ?? title}
        </h1>
      </section>

      <section aria-labelledby={cityLabelId} className="pt-10">
        <div className="mx-auto w-[calc(100%-60px)] max-w-[340px]">
          <h2
            className="font-display mb-5 text-center text-xl leading-6 font-normal text-brand"
            id={cityLabelId}
          >
            {cityPrompt}
          </h2>
          <PropertyCityFilter
            activeCity={activeCity}
            cities={cities}
            hrefBase={hrefBase}
            labelId={cityLabelId}
            placeholder={filterPlaceholder}
          />
        </div>

        <div className="mt-[26px] grid grid-cols-1 gap-y-[70px] sm:grid-cols-2 sm:px-5 nav:grid-cols-3">
          {listings.map((listing, index) => (
            <PropertyListingCard
              eager={index === 0}
              href={`${hrefBase}/${listing.slug}/`}
              key={listing.slug}
              listing={listing}
            />
          ))}
        </div>

        <p className="sr-only" role="status">
          {t("status", {
            count: listings.length,
            location: activeCityLabel
              ? t("location", { city: activeCityLabel })
              : "",
          })}
        </p>
      </section>
      <div aria-hidden="true" className="h-36" />
    </main>
  );
}
