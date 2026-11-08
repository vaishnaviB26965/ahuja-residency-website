import { indexVenues, type PublicVenue } from "@/cms/venue-data";
import type { CafeBreezeContent } from "@/content/cafe-breeze";

import { Link } from "@/i18n/navigation";

export function CafeLocations({
  content,
  venues,
}: {
  content: CafeBreezeContent["locationPanel"];
  venues: readonly PublicVenue[];
}) {
  const index = indexVenues(venues);
  return (
    <section
      aria-label={content.ariaLabel}
      className="bg-panel-blue px-5 py-10 sm:px-10 nav:px-[50px]"
    >
      <div className="mx-auto grid max-w-[1340px] gap-6 sm:grid-cols-2 nav:grid-cols-3">
        {content.locations.map((location) => {
          const venue = index.get(location.venueKey);
          if (!venue) return null;
          return (
            <article
              className="border-rule border bg-white/55 p-6"
              key={venue.key}
            >
              <h3 className="font-display text-brand text-xl">
                {venue.property.name}
              </h3>
              <p className="mt-3 text-sm leading-6">{location.address}</p>
              <p className="mt-3 text-sm leading-6">{venue.summary}</p>
              <div className="mt-4 flex flex-col items-start gap-3">
                <Link
                  className="text-brand underline underline-offset-4"
                  href={`/hotels/${venue.property.slug}/`}
                >
                  {content.propertyLinkLabel}
                </Link>
                <a
                  className="text-brand text-sm underline underline-offset-4"
                  href={location.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {content.linkLabel.replace("{title}", venue.property.name)}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
