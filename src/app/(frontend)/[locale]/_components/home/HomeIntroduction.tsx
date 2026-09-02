import Image from "next/image";
import type { ReactNode } from "react";
import type { HomeContent } from "@/content/home";
import {
  getPropertyCityLabel,
  type PropertyCityLabels,
} from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { getPathname, Link } from "@/i18n/navigation";
import type { SiteDesign } from "@/design-review";
import {
  propertySearchLocationParam,
  propertySearchLocations,
  propertySearchPostTypeParam,
  propertySearchStayLengthParam,
  stayLengthOptions,
} from "../../_data/propertySearch";
import { ActionButton, ActionLink } from "../Action";
import { HomeStatistics } from "./HomeStatistics";

function SearchSelect({
  children,
  label,
  name,
  showLabel,
}: {
  children: ReactNode;
  label: string;
  name: string;
  showLabel: boolean;
}) {
  return (
    <label className="home-search-field block">
      <span className={showLabel ? "home-search-label" : "sr-only"}>
        {label}
      </span>
      <select
        className="home-search-select h-[50px] w-full cursor-pointer appearance-auto border border-rule bg-surface px-[15px] pr-[30px] text-[0.90625rem] text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        defaultValue=""
        name={name}
      >
        {children}
      </select>
    </label>
  );
}

export function HomeIntroduction({
  content,
  design,
  locale,
  locationLabels,
}: {
  content: HomeContent["introduction"];
  design?: SiteDesign;
  locale: Locale;
  locationLabels: PropertyCityLabels;
}) {
  return (
    <>
      <HomeSearch
        content={content.search}
        design={design}
        locale={locale}
        locationLabels={locationLabels}
      />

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
            className="font-display mt-[10px] text-[clamp(1.875rem,3.6vw,2.875rem)] leading-[1.1] font-light tracking-[-0.015em] text-ink"
            id="home-introduction-title"
          >
            {content.title}
          </h2>
          <p className="mt-[30px] max-w-[62ch] text-[clamp(0.96875rem,1.35vw,1.09375rem)] leading-[1.8] text-ink min-[60rem]:mt-5">
            {content.description}
          </p>
          <ActionLink
            className="mt-10 min-[60rem]:mt-[60px]"
            href="/about-us/"
          >
            {content.moreAboutUs}
          </ActionLink>
        </div>
      </section>

      <section aria-label={content.statisticsAriaLabel} className="mt-5">
        <HomeStatistics content={content} locale={locale} />
      </section>
    </>
  );
}

export function HomeSearch({
  content,
  design,
  locale,
  locationLabels,
}: {
  content: HomeContent["introduction"]["search"];
  design?: SiteDesign;
  locale: Locale;
  locationLabels: PropertyCityLabels;
}) {
  const searchPathname = getPathname({
    href: "/blogs/search-listing/",
    locale,
  });
  const usesNewLayout = design === "new";

  return (
    <section
      aria-label={content.ariaLabel}
      className="home-search-section relative z-20 -mt-[70px] px-[10px] py-[10px]"
      id={usesNewLayout ? "find-a-stay" : undefined}
    >
      <form
        action={searchPathname}
        className="home-search-form mx-auto grid max-w-[1340px] gap-5 bg-page px-[30px] py-5 min-[60rem]:grid-cols-[1fr_1fr_0.755fr] min-[60rem]:py-[30px] min-[60rem]:pr-[194px] min-[60rem]:pl-[214px]"
        method="get"
        role="search"
      >
        {design ? <input name="design" type="hidden" value={design} /> : null}
        <input
          name={propertySearchPostTypeParam}
          type="hidden"
          value="ap_product"
        />
        <SearchSelect
          label={content.locationLabel}
          name={propertySearchLocationParam}
          showLabel={usesNewLayout}
        >
          <option value="">{content.allLocations}</option>
          {propertySearchLocations.map((location) => (
            <option key={location} value={location.toLowerCase()}>
              {getPropertyCityLabel(locationLabels, location)}
            </option>
          ))}
        </SearchSelect>
        <SearchSelect
          label={content.stayLengthLabel}
          name={propertySearchStayLengthParam}
          showLabel={usesNewLayout}
        >
          <option value="">{content.allStayLengths}</option>
          {stayLengthOptions.map((value) => (
            <option key={value} value={value}>
              {content.stayLengthLabels[value]}
            </option>
          ))}
        </SearchSelect>
        <ActionButton className="home-search-submit h-[50px]" type="submit">
          {content.submit}
        </ActionButton>
      </form>
    </section>
  );
}
