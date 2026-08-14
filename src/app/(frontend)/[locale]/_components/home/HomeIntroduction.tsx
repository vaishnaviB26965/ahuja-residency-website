import Image from "next/image";
import type { ReactNode } from "react";
import type { HomeContent } from "@/content/home";
import type { Locale } from "@/i18n/locales";
import { getPathname, Link } from "@/i18n/navigation";
import {
  propertySearchLocationParam,
  propertySearchLocations,
  propertySearchPostTypeParam,
  propertySearchStayLengthParam,
  stayLengthOptions,
} from "../../_data/propertySearch";
import { HomeStatistics } from "./HomeStatistics";

function SearchSelect({
  children,
  label,
  name,
}: {
  children: ReactNode;
  label: string;
  name: string;
}) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <select
        className="h-[50px] w-full cursor-pointer appearance-auto bg-rule px-[15px] pr-[30px] text-[14.4px] text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        defaultValue=""
        name={name}
      >
        {children}
      </select>
    </label>
  );
}

function getLocationLabel(
  labels: HomeContent["locationLabels"],
  location: string,
) {
  if (!Object.hasOwn(labels, location)) {
    throw new Error(`Missing localized search location: ${location}`);
  }

  return labels[location as keyof typeof labels];
}

export function HomeIntroduction({
  content,
  locale,
  locationLabels,
}: {
  content: HomeContent["introduction"];
  locale: Locale;
  locationLabels: HomeContent["locationLabels"];
}) {
  const searchPathname = getPathname({
    href: "/blogs/search-listing/",
    locale,
  });

  return (
    <>
      <section
        aria-label={content.search.ariaLabel}
        className="relative z-20 -mt-[70px] px-[10px] py-[10px]"
      >
        <form
          action={searchPathname}
          className="mx-auto grid max-w-[1340px] gap-5 bg-page px-[30px] py-5 min-[60rem]:grid-cols-[1fr_1fr_0.755fr] min-[60rem]:py-[30px] min-[60rem]:pr-[194px] min-[60rem]:pl-[214px]"
          method="get"
          role="search"
        >
          <input
            name={propertySearchPostTypeParam}
            type="hidden"
            value="ap_product"
          />
          <SearchSelect
            label={content.search.locationLabel}
            name={propertySearchLocationParam}
          >
            <option value="">{content.search.allLocations}</option>
            {propertySearchLocations.map((location) => (
              <option key={location} value={location.toLowerCase()}>
                {getLocationLabel(locationLabels, location)}
              </option>
            ))}
          </SearchSelect>
          <SearchSelect
            label={content.search.stayLengthLabel}
            name={propertySearchStayLengthParam}
          >
            <option value="">{content.search.allStayLengths}</option>
            {stayLengthOptions.map(([value]) => (
              <option key={value} value={value}>
                {content.search.stayLengthLabels[value]}
              </option>
            ))}
          </SearchSelect>
          <button
            className="font-display h-[50px] cursor-pointer rounded-full bg-brand text-[14px] text-white uppercase transition-colors hover:bg-[#4cbcdc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            type="submit"
          >
            {content.search.submit}
          </button>
        </form>
      </section>

      <section
        aria-labelledby="home-introduction-title"
        className="home-introduction mx-auto mt-5 grid max-w-[1440px] items-center gap-10 px-[35px] pt-[10px] pb-5 min-[60rem]:mt-10 min-[60rem]:mb-[70px] min-[60rem]:min-h-[520px] min-[60rem]:grid-cols-2 min-[60rem]:gap-5 min-[60rem]:px-[40px] min-[60rem]:py-[10px]"
      >
        <Link
          className="home-introduction-image mx-auto block w-full max-w-[500px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          href="/about-us/"
        >
          <Image
            alt={content.aboutImageAlt}
            className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105"
            height={500}
            sizes="(max-width: 59.999rem) calc(100vw - 70px), 500px"
            src="https://ahujaresidences.com/wp-content/uploads/2025/09/home_about_us.webp"
            width={500}
          />
        </Link>

        <div className="home-introduction-copy min-[60rem]:min-h-[283px] min-[60rem]:p-[10px]">
          <h2
            className="font-display mt-[10px] text-[29.6912px] leading-[1.1] font-normal text-brand"
            id="home-introduction-title"
          >
            {content.title}
          </h2>
          <p className="mt-[30px] text-[16px] leading-[1.7] text-black min-[60rem]:mt-5">
            {content.description}
          </p>
          <Link
            className="font-display mt-10 inline-flex min-h-[50px] items-center rounded-full bg-brand px-[30px] text-[14px] text-white uppercase transition-colors hover:bg-[#4cbcdc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand min-[60rem]:mt-[60px]"
            href="/about-us/"
          >
            {content.moreAboutUs}
          </Link>
        </div>
      </section>

      <section aria-label={content.statisticsAriaLabel} className="mt-5">
        <HomeStatistics content={content} locale={locale} />
      </section>
    </>
  );
}
