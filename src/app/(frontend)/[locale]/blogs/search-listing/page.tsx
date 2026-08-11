import type { Metadata } from "next";
import Link from "next/link";
import { PropertyListingCard } from "../../_components/PropertyArchive";
import {
  getPropertySearchResults,
  resolvePropertySearchFilters,
} from "../../_data/propertySearch";

export const metadata: Metadata = {
  title: "Find Hotels and Serviced Apartments | Ahuja Residences",
  description:
    "Find Ahuja Residences hotels and serviced apartments by location and length of stay.",
  robots: { follow: false, index: false },
};

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const filters = resolvePropertySearchFilters(await searchParams);
  const results = getPropertySearchResults(filters);

  return (
    <main id="main-content">
      <section aria-labelledby="search-results-title" className="pb-36">
        <h1 className="sr-only" id="search-results-title">
          Available properties
        </h1>

        {results.length > 0 ? (
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-y-[70px] px-5 pt-[106px] sm:grid-cols-2 min-[75rem]:grid-cols-3">
            {results.map((property, index) => (
              <PropertyListingCard
                eager={index < 3}
                href={property.href}
                key={property.href}
                listing={property}
                sizes="(min-width: 75rem) 31vw, (min-width: 40rem) 44vw, 100vw"
              />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-2xl px-5 pt-[150px] text-center">
            <div className="bg-panel-blue px-6 py-12">
              <h2 className="font-display text-2xl font-normal text-brand">
                No matching properties
              </h2>
              <p className="mt-3 text-muted">
                Try another location or length of stay.
              </p>
              <Link
                className="font-display mt-6 inline-flex min-h-[46px] items-center rounded-full bg-brand px-6 text-sm text-white uppercase transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                href="/blogs/search-listing/"
              >
                View all properties
              </Link>
            </div>
          </div>
        )}

        <p className="sr-only" role="status">
          Showing {results.length} {results.length === 1 ? "property" : "properties"}
          {filters.location ? ` in ${filters.location}` : ""}.
        </p>
      </section>
    </main>
  );
}
