import { querySiteSettings } from "@/cms/queries/site-settings";
import type { Metadata } from "next";
import { getPropertyListingsContent } from "@/content/property-listings";
import { hotelCities } from "@/content/property-cities";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { resolveDesignReview } from "@/design-review";
import { resolvePropertyCity } from "../_components/PropertyListings";
import { HotelListings } from "./HotelListings";

type HotelsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{
    city?: string | string[];
    design?: string | string[];
  }>;
};

export async function generateMetadata({
  params,
}: HotelsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getPropertyListingsContent(locale)).hotels.metadata,
    path: "/hotels/",
  });
}

export default async function HotelsPage({
  params,
  searchParams,
}: HotelsPageProps) {
  const { locale } = await params;
  const query = await searchParams;
  const activeCity = resolvePropertyCity(hotelCities, query.city);
  const review = resolveDesignReview(query.design);

  const settings = await querySiteSettings(locale);
  return (
    <>
    <HotelListings
      activeCity={activeCity}
      design={review.design}
      locale={locale}
    />
    {settings.upcomingHotels?.length ? (
      <section id="coming-soon" aria-labelledby="coming-soon-title" className="mx-auto max-w-[1340px] px-5 py-14 sm:px-10">
        <h2 id="coming-soon-title" className="font-display text-brand text-3xl">{(await getPropertyListingsContent(locale)).hotels.upcomingTitle}</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {settings.upcomingHotels.map((hotel) => (
            <article className="border-rule border-t pt-5" key={hotel.id}>
              <h3 className="font-display text-brand text-xl">{hotel.name}</h3>
              <p className="mt-3 leading-7">{hotel.description}</p>
            </article>
          ))}
        </div>
      </section>
    ) : null}
    </>
  );
}
