import { getTranslations } from "next-intl/server";

import type { RelatedPropertyListing } from "@/cms/property-listing-data";
import {
  addDesignReviewToHref,
  type SiteDesign,
} from "@/design-review";
import { PropertyListingCard } from "../PropertyListings";
import { PropertySection } from "./PropertyDetailContent";

export async function PropertyRelatedProperties({
  design,
  listings,
}: {
  design?: SiteDesign;
  listings: readonly RelatedPropertyListing[];
}) {
  if (listings.length === 0) {
    return null;
  }

  const t = await getTranslations("propertyTemplate");

  return (
    <PropertySection id="related-properties" title={t("relatedProperties")}>
      <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {listings.map((listing) => {
          const directory =
            listing.propertyType === "hotel" ? "hotels" : "service-apartments";

          return (
            <PropertyListingCard
              eager={false}
              headingLevel="h3"
              href={
                design
                  ? addDesignReviewToHref(
                      `/${directory}/${listing.slug}/`,
                      design,
                    )
                  : `/${directory}/${listing.slug}/`
              }
              key={`${listing.propertyType}:${listing.slug}`}
              listing={listing}
              sizes="(min-width: 80rem) 28vw, (min-width: 40rem) 42vw, calc(100vw - 40px)"
              unoptimized
            />
          );
        })}
      </div>
    </PropertySection>
  );
}
