"use client";

import { usePathname, useRouter } from "next/navigation";
import type { ChangeEvent } from "react";

export function ArchiveCityFilter({
  activeCity,
  cities,
  labelId,
  placeholder,
}: {
  activeCity?: string;
  cities: readonly string[];
  labelId: string;
  placeholder: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const city = event.currentTarget.value;
    const destination = city
      ? `${pathname}?city=${encodeURIComponent(city)}`
      : pathname;

    router.replace(destination, { scroll: false });
  };

  return (
    <select
      aria-labelledby={labelId}
      className="h-[50px] w-full cursor-pointer appearance-auto bg-rule px-[15px] pr-[30px] text-[0.9rem] leading-[38px] font-semibold text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      id={`${labelId}-select`}
      onChange={handleChange}
      value={activeCity ?? ""}
    >
      <option value="">{placeholder}</option>
      {cities.map((city) => (
        <option key={city} value={city}>
          {city}
        </option>
      ))}
    </select>
  );
}
