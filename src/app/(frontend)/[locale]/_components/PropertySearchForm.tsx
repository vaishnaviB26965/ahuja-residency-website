import type { ReactNode } from "react";

import {
  getPropertyCityLabel,
  type PropertyCityLabels,
} from "@/content/property-listings";

import {
  propertySearchLocationParam,
  propertySearchLocations,
  propertySearchPostTypeParam,
  propertySearchTypeParam,
  type PropertySearchFilters,
} from "@/property-search-filters";
import { ActionButton } from "./Action";

import "./property-search-form.css";
import { PropertySearchDates } from "./PropertySearchDates";

type PropertySearchFormContent = {
  checkInLabel: string;
  checkOutLabel: string;
  allLocations: string;
  ariaLabel: string;
  locationLabel: string;
  submit: string;
};

function SearchSelect({
  children,
  defaultValue,
  label,
  name,
  showLabel,
}: {
  children: ReactNode;
  defaultValue: string;
  label: string;
  name: string;
  showLabel: boolean;
}) {
  return (
    <label className="property-search-field block">
      <span className={showLabel ? "property-search-label" : "sr-only"}>
        {label}
      </span>
      <select
        className="property-search-select h-[50px] w-full cursor-pointer appearance-auto border border-rule bg-surface px-[15px] pr-[30px] text-[0.90625rem] text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        defaultValue={defaultValue}
        name={name}
      >
        {children}
      </select>
    </label>
  );
}

export function PropertySearchForm({
  action,
  className,
  content,
  locationLabels,
  propertyType,
  checkIn,
  checkOut,
  selectedLocation,
  showLabels,
}: {
  action: string;
  className: string;
  content: PropertySearchFormContent;

  locationLabels: PropertyCityLabels;
  propertyType?: PropertySearchFilters["propertyType"];
  checkIn?: string;
  checkOut?: string;
  selectedLocation?: string;
  showLabels: boolean;
}) {
  const formClassName = `${"property-search-form-new "}${className}`;

  return (
    <form
      action={action}
      aria-label={content.ariaLabel}
      className={formClassName}
      method="get"
      role="search"
    >
      <input
        name={propertySearchPostTypeParam}
        type="hidden"
        value="ap_product"
      />
      {propertyType ? (
        <input
          name={propertySearchTypeParam}
          type="hidden"
          value={propertyType}
        />
      ) : null}
      <SearchSelect
        defaultValue={selectedLocation?.toLowerCase() ?? ""}
        label={content.locationLabel}
        name={propertySearchLocationParam}
        showLabel={showLabels}
      >
        <option value="">{content.allLocations}</option>
        {propertySearchLocations.map((location) => (
          <option key={location} value={location.toLowerCase()}>
            {getPropertyCityLabel(locationLabels, location)}
          </option>
        ))}
      </SearchSelect>
      <PropertySearchDates
        key={`${checkIn ?? ""}:${checkOut ?? ""}`}
        checkIn={checkIn}
        checkOut={checkOut}
        checkInLabel={content.checkInLabel}
        checkOutLabel={content.checkOutLabel}
      />
      <ActionButton className="property-search-submit h-[50px]" type="submit">
        {content.submit}
      </ActionButton>
    </form>
  );
}
