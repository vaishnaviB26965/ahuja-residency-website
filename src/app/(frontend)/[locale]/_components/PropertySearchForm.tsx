import type { ReactNode } from "react";

import {
  getPropertyCityLabel,
  type PropertyCityLabels,
} from "@/content/property-listings";
import type { SiteDesign } from "@/design-review";

import {
  propertySearchLocationParam,
  propertySearchLocations,
  propertySearchPostTypeParam,
  propertySearchStayLengthParam,
  propertySearchTypeParam,
  type PropertySearchListing,
  type StayLength,
  stayLengthOptions,
} from "../_data/propertySearch";
import { ActionButton } from "./Action";

import "./property-search-form.css";
import { PropertySearchDates } from "./PropertySearchDates";

type PropertySearchFormContent = {
  checkInLabel: string;
  checkOutLabel: string;
  dateHint: string;
  invalidDates: string;
  allLocations: string;
  allStayLengths: string;
  ariaLabel: string;
  locationLabel: string;
  stayLengthLabel: string;
  stayLengthLabels: Record<StayLength, string>;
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
  design,
  locationLabels,
  propertyType,
  checkIn,
  checkOut,
  selectedLocation,
  selectedStayLength,
  showLabels,
}: {
  action: string;
  className: string;
  content: PropertySearchFormContent;
  design?: SiteDesign;
  locationLabels: PropertyCityLabels;
  propertyType?: PropertySearchListing["propertyType"];
  checkIn?: string;
  checkOut?: string;
  selectedLocation?: string;
  selectedStayLength?: StayLength;
  showLabels: boolean;
}) {
  const formClassName = `${
    design === "new" ? "property-search-form-new " : ""
  }${className}`;

  return (
    <form
      action={action}
      aria-label={content.ariaLabel}
      className={formClassName}
      method="get"
      role="search"
    >
      {design ? <input name="design" type="hidden" value={design} /> : null}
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
      {design === "new" ? (
        <PropertySearchDates
          key={`${checkIn ?? ""}:${checkOut ?? ""}`}
          checkIn={checkIn}
          checkOut={checkOut}
          checkInLabel={content.checkInLabel}
          checkOutLabel={content.checkOutLabel}
        />
      ) : (
        <SearchSelect
          defaultValue={selectedStayLength ?? ""}
          label={content.stayLengthLabel}
          name={propertySearchStayLengthParam}
          showLabel={showLabels}
        >
          <option value="">{content.allStayLengths}</option>
          {stayLengthOptions.map((value) => (
            <option key={value} value={value}>
              {content.stayLengthLabels[value]}
            </option>
          ))}
        </SearchSelect>
      )}
      <ActionButton
        className="property-search-submit h-[50px]"
        type="submit"
      >
        {content.submit}
      </ActionButton>
      {design === "new" ? <p className="property-search-date-hint">{content.dateHint}</p> : null}
    </form>
  );
}
