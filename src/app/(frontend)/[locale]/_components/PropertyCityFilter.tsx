"use client";

import { useRouter } from "@/i18n/navigation";
import {
  addDesignReviewToHref,
  type SiteDesign,
} from "@/design-review";
import type { ChangeEvent } from "react";

export function PropertyCityFilter({
  activeCity,
  cities,
  design,
  hrefBase,
  labelId,
  placeholder,
}: {
  activeCity?: string;
  cities: readonly { label: string; value: string }[];
  design?: SiteDesign;
  hrefBase: string;
  labelId: string;
  placeholder: string;
}) {
  const router = useRouter();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const city = event.currentTarget.value;
    const destination = city
      ? `${hrefBase}/${encodeURIComponent(city.toLowerCase())}/`
      : `${hrefBase}/`;

    router.replace(
      design ? addDesignReviewToHref(destination, design) : destination,
      { scroll: false },
    );
  };

  return (
    <select
      aria-labelledby={labelId}
      className="property-city-filter h-[50px] w-full cursor-pointer appearance-auto bg-rule px-[15px] pr-[30px] text-[0.9rem] leading-[38px] font-semibold text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      id={`${labelId}-select`}
      onChange={handleChange}
      value={activeCity ?? ""}
    >
      <option value="">{placeholder}</option>
      {cities.map((city) => (
        <option key={city.value} value={city.value}>
          {city.label}
        </option>
      ))}
    </select>
  );
}
