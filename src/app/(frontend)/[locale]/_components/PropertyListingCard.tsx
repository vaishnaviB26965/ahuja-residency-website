import Image from "next/image";
import type { PropertyListing } from "@/content/property-listings";
import { Link } from "@/i18n/navigation";

export function PropertyListingCard({
  href,
  listing,
  eager,
  headingLevel = "h2",
  sizes = "(min-width: 60rem) 31vw, (min-width: 40rem) 44vw, 100vw",
  unoptimized = false,
}: {
  href: string;
  listing: PropertyListing;
  eager: boolean;
  headingLevel?: "h2" | "h3";
  sizes?: string;
  unoptimized?: boolean;
}) {
  const Heading = headingLevel;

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
            unoptimized={unoptimized}
          />
        </div>
        <div className="px-[15px] pb-[15px]">
          <div className="pt-[25px] pb-[10px]">
            <Heading className="font-display mb-[10px] text-[22px] leading-[1.1] font-normal text-[#0d324d] nav:text-2xl">
              {listing.title}
            </Heading>
          </div>
        </div>
      </Link>
    </article>
  );
}
