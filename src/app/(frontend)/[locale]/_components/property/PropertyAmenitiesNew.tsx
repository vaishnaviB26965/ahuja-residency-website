"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { PropertyContent } from "../../_data/propertyContent";

export function PropertyAmenitiesNew({ groups }: { groups: PropertyContent["featureGroups"] }) {
  const [expanded, setExpanded] = useState(false);
  const t = useTranslations("propertyTemplate.redesign");
  const seen = new Set<string>();
  const uniqueGroups = groups.map((group) => ({
    title: group.title,
    items: group.items.filter(({ label }) => {
      const key = label.trim().toLocaleLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
  })).filter((group) => group.items.length > 0);
  const items = uniqueGroups.flatMap((group) => group.items);

  if (!items.length) return null;

  return (
    <section className="property-new-amenities" id="amenities-1" aria-labelledby="amenities-title">
      <h2 id="amenities-title">{t("amenities")}</h2>
      <div id="property-amenities-list" className={expanded ? "property-new-amenity-groups" : undefined}>
        {expanded ? uniqueGroups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <ul>{group.items.map((item) => <li key={item.label}>{item.label}</li>)}</ul>
          </div>
        )) : (
          <ul>{items.slice(0, 8).map((item) => <li key={item.label}>{item.label}</li>)}</ul>
        )}
      </div>
      {items.length > 8 ? (
        <button
          aria-controls="property-amenities-list"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          type="button"
        >
          {expanded ? t("fewerAmenities") : t("allAmenities", { count: items.length })}
        </button>
      ) : null}
    </section>
  );
}
