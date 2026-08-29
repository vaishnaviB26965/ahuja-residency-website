export type CmsOwnedProperty = {
  propertyType: "hotel" | "service-apartment";
  slug: string;
};

type PropertyIdentityUpdate = Partial<CmsOwnedProperty>;

// Add a property only after its published CMS record and durable media are verified.
export const cmsOwnedProperties: readonly CmsOwnedProperty[] = [
  {
    propertyType: "hotel",
    slug: "ahuja-residency-sunder-nagar",
  },
  {
    propertyType: "hotel",
    slug: "ahuja-residency-noida",
  },
  {
    propertyType: "hotel",
    slug: "air-by-ahuja-residences",
  },
  {
    propertyType: "hotel",
    slug: "ar-suites-klj-square",
  },
  {
    propertyType: "hotel",
    slug: "ahuja-residency-sage",
  },
  {
    propertyType: "hotel",
    slug: "ahuja-residences-gcr",
  },
  {
    propertyType: "hotel",
    slug: "hays-air-by-ahuja-residences",
  },
  {
    propertyType: "hotel",
    slug: "ar-suites-fontana-bay",
  },
  {
    propertyType: "hotel",
    slug: "ar-suites-jewels-royale",
  },
  {
    propertyType: "hotel",
    slug: "ahuja-residency-parklane",
  },
  {
    propertyType: "hotel",
    slug: "ahuja-residency-city-centre",
  },
  {
    propertyType: "hotel",
    slug: "ahuja-residency-cybercity-2",
  },
  {
    propertyType: "hotel",
    slug: "ahuja-residency-dlf-phase-2",
  },
  {
    propertyType: "hotel",
    slug: "ahuja-residency-mayfield-garden",
  },
  {
    propertyType: "hotel",
    slug: "ahuja-residency-cyber-city-1",
  },
  {
    propertyType: "hotel",
    slug: "ar-suites-sohna-road",
  },
  {
    propertyType: "service-apartment",
    slug: "dlf-crest-sector-54-gurgaon",
  },
  {
    propertyType: "service-apartment",
    slug: "mahindra-luminare",
  },
  {
    propertyType: "service-apartment",
    slug: "the-room-central-park-ii",
  },
  {
    propertyType: "service-apartment",
    slug: "la-lagune-gurugram",
  },
  {
    propertyType: "service-apartment",
    slug: "castle-rock-hiranandani-mumbai",
  },
  {
    propertyType: "service-apartment",
    slug: "the-metrozone-by-ozone-group-chennai",
  },
  {
    propertyType: "service-apartment",
    slug: "ireo-grand-arch",
  },
  {
    propertyType: "service-apartment",
    slug: "hines-elevate",
  },
  {
    propertyType: "service-apartment",
    slug: "suncity-platinum-towers",
  },
  {
    propertyType: "service-apartment",
    slug: "defence-colony-delhi",
  },
  {
    propertyType: "service-apartment",
    slug: "vasant-vihar-delhi",
  },
  {
    propertyType: "service-apartment",
    slug: "78gokuldham-ahmedabad",
  },
  {
    propertyType: "service-apartment",
    slug: "one49-ahmedabad",
  },
  {
    propertyType: "service-apartment",
    slug: "shanti-niketan",
  },
  {
    propertyType: "service-apartment",
    slug: "anand-niketan",
  },
  {
    propertyType: "service-apartment",
    slug: "emaar-digi-home",
  },
  {
    propertyType: "service-apartment",
    slug: "the-crest-velachery-chennai",
  },
  {
    propertyType: "service-apartment",
    slug: "dlf-primus-gurgaon",
  },
  {
    propertyType: "service-apartment",
    slug: "kalhar-blues-greens-ahmedabad",
  },
  {
    propertyType: "service-apartment",
    slug: "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
  },
  {
    propertyType: "service-apartment",
    slug: "central-park",
  },
  {
    propertyType: "service-apartment",
    slug: "dlf-park-place",
  },
  {
    propertyType: "service-apartment",
    slug: "dlf-belaire-sector-54-gurugram",
  },
  {
    propertyType: "service-apartment",
    slug: "m3m-golf-estate",
  },
  {
    propertyType: "service-apartment",
    slug: "belgravia-central-park-ii",
  },
];

export function getCmsOwnedPropertySlugs(
  propertyType: CmsOwnedProperty["propertyType"],
) {
  return cmsOwnedProperties
    .filter((property) => property.propertyType === propertyType)
    .map((property) => property.slug);
}

export function isCmsOwnedProperty(
  slug: string,
  propertyType: CmsOwnedProperty["propertyType"],
) {
  return cmsOwnedProperties.some(
    (property) =>
      property.slug === slug && property.propertyType === propertyType,
  );
}

export function changesCmsOwnedPropertyIdentity(
  current: CmsOwnedProperty,
  update: PropertyIdentityUpdate,
  ownedProperties: readonly CmsOwnedProperty[] = cmsOwnedProperties,
) {
  const isOwned = ownedProperties.some(
    (property) =>
      property.slug === current.slug &&
      property.propertyType === current.propertyType,
  );

  return (
    isOwned &&
    ((update.slug !== undefined && update.slug !== current.slug) ||
      (update.propertyType !== undefined &&
        update.propertyType !== current.propertyType))
  );
}

export function getUnpublishedCmsPropertyPaths(
  publishedProperties: readonly CmsOwnedProperty[],
  ownedProperties: readonly CmsOwnedProperty[] = cmsOwnedProperties,
) {
  const published = new Set(
    publishedProperties.map(
      ({ propertyType, slug }) => `${propertyType}:${slug}`,
    ),
  );

  return ownedProperties
    .filter(
      ({ propertyType, slug }) =>
        !published.has(`${propertyType}:${slug}`),
    )
    .map(({ propertyType, slug }) => {
      const directory =
        propertyType === "hotel" ? "hotels" : "service-apartments";
      return `/${directory}/${slug}/`;
    });
}
