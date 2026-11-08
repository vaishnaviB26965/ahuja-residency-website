import type { HomeContent } from "@/content/home";
import type { PropertyCityLabels } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { getPathname } from "@/i18n/navigation";

import { PropertySearchForm } from "../PropertySearchForm";

export function HomeSearch({
  content,
  locale,
  locationLabels,
}: {
  content: HomeContent["introduction"]["search"];

  locale: Locale;
  locationLabels: PropertyCityLabels;
}) {
  const searchPathname = getPathname({
    href: "/blogs/search-listing/",
    locale,
  });

  return (
    <section
      aria-label={content.ariaLabel}
      className="home-search-section relative z-20 -mt-[70px] px-[10px] py-[10px]"
      id="find-a-stay"
    >
      <PropertySearchForm
        action={searchPathname}
        className="home-search-form mx-auto grid max-w-[1340px] gap-5 bg-page px-[30px] py-5 min-[60rem]:grid-cols-[1fr_1fr_0.755fr] min-[60rem]:py-[30px] min-[60rem]:pr-[194px] min-[60rem]:pl-[214px]"
        content={content}

        locationLabels={locationLabels}
        showLabels={true}
      />
    </section>
  );
}
