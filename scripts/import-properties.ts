import { createHash } from "node:crypto";
import path from "node:path";
import type { CollectionSlug, File, Payload, Where } from "payload";
import sharp from "sharp";

import {
  getPropertyListingsContent,
  type PropertyListingSource,
} from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { hotels } from "@/app/(frontend)/[locale]/hotels/data";
import {
  getPropertyBookingConfig,
} from "@/app/(frontend)/[locale]/_data/booking";
import { propertyHomepageImages } from "@/app/(frontend)/[locale]/_data/propertyHomepageImages";
import {
  findProperty,
  getSnapshotPropertyParams,
  type PropertyContent,
  type PropertyType,
} from "@/app/(frontend)/[locale]/_data/propertyContent";
import { serviceApartments } from "@/app/(frontend)/[locale]/service-apartments/data";
import {
  assertPreviewImportEnvironment,
  matchesImportHash,
} from "@/cms/property-import-target";
import {
  getVercelBlobPublicHostname,
} from "@/cms/vercel-blob";

const sourceSystem = "frontend-property-snapshot";
const allowedMediaHosts = new Set([
  "ahujaresidences.com",
  "www.ahujaresidences.com",
  "digitactix.co.in",
  "www.digitactix.co.in",
]);
const maximumMediaBytes = 30 * 1024 * 1024;
const maximumPreparedMediaBytes = 250 * 1024 * 1024;
const mediaPreflightConcurrency = 4;
const propertyImportVersion = 2;

type Id = number | string;
type ImportableCollection = Extract<
  CollectionSlug,
  "amenities" | "cities" | "faqs" | "media" | "properties" | "testimonials"
>;
type LocalizedPair<Value> = Record<Locale, Value>;
type SourceAction = "created" | "unchanged" | "updated";

type ImportCounts = Record<
  ImportableCollection,
  Record<SourceAction, number>
>;

type SourceListing = {
  city: string;
  image: string;
  propertyType: PropertyType;
  slug: string;
  sortOrder: number;
};

type ListingCopy = {
  accessibleName?: string;
  title: string;
};

type MediaCandidate = {
  alt: LocalizedPair<string>;
  decorative: boolean;
  priority: number;
  role: string;
};

type MediaPlan = {
  alt: LocalizedPair<string>;
  decorative: boolean;
  recordId: string;
  roles: string[];
  url: string;
};

type CityPlan = {
  hash: string;
  localized: LocalizedPair<{
    hotelArchiveSeo?: ListingSeo;
    name: string;
    serviceApartmentArchiveSeo?: ListingSeo;
  }>;
  slug: string;
};

type ListingSeo = {
  description?: string;
  title?: string;
};

type AmenityPlan = {
  category: AmenityCategory;
  hash: string;
  iconUrl?: string;
  key: string;
  name: LocalizedPair<string>;
};

type AmenityCategory = "featured" | "property" | "room" | "safety";

type FaqPlan = {
  answer: LocalizedPair<string>;
  hash: string;
  key: string;
  propertySourceUrl: string;
  question: LocalizedPair<string>;
};

type TestimonialPlan = {
  author: LocalizedPair<string>;
  hash: string;
  key: string;
  propertySourceUrl: string;
  quote: LocalizedPair<string>;
  rating: number | null;
};

type PropertyPlan = {
  amenityKeys: string[][];
  booking: {
    mode: "booking" | "enquiry";
    provider?: "bookmystay" | "synxis";
    providerChainId?: string;
    providerPropertyId?: string;
  };
  citySlug: string;
  faqKeys: string[];
  hash: string;
  homepageImageUrl?: string;
  listing: SourceListing;
  listingCopy: LocalizedPair<ListingCopy>;
  localized: LocalizedPair<PropertyContent>;
  testimonialKeys: string[];
};

type ImportPlan = {
  amenities: AmenityPlan[];
  cities: CityPlan[];
  conflicts: string[];
  faqs: FaqPlan[];
  media: MediaPlan[];
  properties: PropertyPlan[];
  testimonials: TestimonialPlan[];
};

type ImportReferences = {
  amenities: Map<string, Id>;
  cities: Map<string, Id>;
  faqs: Map<string, Id>;
  media: Map<string, Id>;
  testimonials: Map<string, Id>;
};

type CommandOptions = {
  all: boolean;
  apply: boolean;
  slugs: string[];
  target?: "local" | "preview";
};

type PreparedFile = {
  file: File;
  sourceHash: string;
};

const options = parseArguments(process.argv.slice(2));
const selectedSlugs = resolveSelectedSlugs(options);
const plan = buildImportPlan(selectedSlugs);

printPlan(plan, options);

if (plan.conflicts.length > 0) {
  if (options.apply) {
    throw new Error("Resolve every reported source conflict before applying.");
  }
} else if (options.apply) {
  assertApplyTarget(options);
  await applyImport(plan, options.target);
}

function parseArguments(arguments_: string[]): CommandOptions {
  const options: CommandOptions = {
    all: false,
    apply: false,
    slugs: [],
  };

  for (const argument of arguments_) {
    if (argument === "--all") {
      options.all = true;
    } else if (argument === "--apply") {
      options.apply = true;
    } else if (argument === "--dry-run") {
      continue;
    } else if (argument === "--target=local") {
      options.target = "local";
    } else if (argument === "--target=preview") {
      options.target = "preview";
    } else if (argument.startsWith("--slug=")) {
      const slug = argument.slice("--slug=".length).trim();
      if (!slug) {
        throw new Error("--slug requires a property slug.");
      }
      options.slugs.push(slug);
    } else {
      throw new Error(`Unknown argument: ${argument}`);
    }
  }

  if (options.all && options.slugs.length > 0) {
    throw new Error("Use either --all or one or more --slug arguments.");
  }

  if (options.apply && options.all) {
    throw new Error(
      "Bulk apply stays disabled until both draft pilots pass review.",
    );
  }

  if (options.apply && !options.target) {
    throw new Error("Apply requires an explicit --target=local or --target=preview flag.");
  }

  if (
    options.apply &&
    options.target === "preview" &&
    (options.all || options.slugs.length !== 1)
  ) {
    throw new Error("Preview apply requires exactly one explicit --slug.");
  }

  return options;
}

function resolveSelectedSlugs(options: CommandOptions) {
  const knownSlugs = new Set([
    ...getSnapshotPropertyParams("hotel").map(({ slug }) => slug),
    ...getSnapshotPropertyParams("service-apartment").map(({ slug }) => slug),
  ]);
  const selected = options.all
    ? [...knownSlugs]
    : options.slugs;
  if (selected.length === 0) {
    throw new Error("Choose one or more --slug values, or use --all for a dry-run audit.");
  }
  const unknown = selected.filter((slug) => !knownSlugs.has(slug));

  if (unknown.length > 0) {
    throw new Error(`Unknown property slug(s): ${unknown.join(", ")}`);
  }

  return [...new Set(selected)];
}

function buildImportPlan(selectedSlugs: string[]): ImportPlan {
  const conflicts: string[] = [];
  const mediaCandidates = new Map<string, MediaCandidate[]>();
  const amenities = new Map<string, AmenityPlan>();
  const cities = new Map<string, CityPlan>();
  const faqs: FaqPlan[] = [];
  const testimonials: TestimonialPlan[] = [];
  const properties: PropertyPlan[] = [];
  const listings = buildSourceListings();

  for (const slug of selectedSlugs) {
    const listing = listings.get(slug);
    if (!listing) {
      conflicts.push(`${slug}: listing source is missing`);
      continue;
    }

    const en = findProperty("en", slug, listing.propertyType);
    const ja = findProperty("ja", slug, listing.propertyType);
    if (!en || !ja) {
      conflicts.push(`${slug}: paired property details are missing`);
      continue;
    }

    const localized = { en, ja };
    const listingCopy = {
      en: getListingCopy("en", listing.propertyType, slug),
      ja: getListingCopy("ja", listing.propertyType, slug),
    };
    const citySlug = toKey(en.city);

    addCityPlan(cities, citySlug, en.city, ja.city);
    addMediaCandidate(mediaCandidates, listing.image, {
      alt: { en: en.name, ja: ja.name },
      decorative: false,
      priority: 10,
      role: `${slug}:listing`,
    });

    for (const [index, image] of en.heroImages.entries()) {
      const japaneseImage = ja.heroImages[index];
      if (!japaneseImage || japaneseImage.url !== image.url) {
        conflicts.push(`${slug}: hero image ${index + 1} differs by locale`);
        continue;
      }
      addMediaCandidate(mediaCandidates, image.url, {
        alt: { en: image.alt, ja: japaneseImage.alt },
        decorative: false,
        priority: 100,
        role: `${slug}:hero:${index + 1}`,
      });
    }

    for (const [roomIndex, room] of en.roomTypes.entries()) {
      const japaneseRoom = ja.roomTypes[roomIndex];
      if (!japaneseRoom) {
        conflicts.push(`${slug}: room ${roomIndex + 1} differs by locale`);
        continue;
      }

      for (const [imageIndex, image] of room.images.entries()) {
        const japaneseImage = japaneseRoom.images[imageIndex];
        if (!japaneseImage || japaneseImage.url !== image.url) {
          conflicts.push(
            `${slug}: room ${roomIndex + 1} image ${imageIndex + 1} differs by locale`,
          );
          continue;
        }
        addMediaCandidate(mediaCandidates, image.url, {
          alt: { en: image.alt, ja: japaneseImage.alt },
          decorative: false,
          priority: 100,
          role: `${slug}:room:${roomIndex + 1}:${imageIndex + 1}`,
        });
      }
    }

    for (const [index, floorPlan] of en.floorPlans.entries()) {
      const japaneseFloorPlan = ja.floorPlans[index];
      if (!japaneseFloorPlan || japaneseFloorPlan.image !== floorPlan.image) {
        conflicts.push(`${slug}: floor plan ${index + 1} differs by locale`);
        continue;
      }
      addMediaCandidate(mediaCandidates, floorPlan.image, {
        alt: { en: floorPlan.name, ja: japaneseFloorPlan.name },
        decorative: false,
        priority: 80,
        role: `${slug}:floor-plan:${index + 1}`,
      });
    }

    addMediaCandidate(mediaCandidates, en.seo.image, {
      alt: { en: en.name, ja: ja.name },
      decorative: false,
      priority: 10,
      role: `${slug}:seo`,
    });

    const amenityKeys = buildPropertyAmenities(
      amenities,
      mediaCandidates,
      conflicts,
      localized,
    );
    const faqKeys = en.faqs.map((faq, index) => {
      const japaneseFaq = ja.faqs[index];
      const key = `${slug}-faq-${index + 1}`;
      if (!japaneseFaq) {
        conflicts.push(`${slug}: FAQ ${index + 1} differs by locale`);
        return key;
      }
      const record = {
        answer: { en: faq.answer, ja: japaneseFaq.answer },
        key,
        propertySourceUrl: en.sourceUrl,
        question: { en: faq.question, ja: japaneseFaq.question },
      };
      faqs.push({ ...record, hash: hashValue(record) });
      return key;
    });
    const testimonialKeys = en.testimonials.map((testimonial, index) => {
      const japaneseTestimonial = ja.testimonials[index];
      const key = `${slug}-testimonial-${index + 1}`;
      if (
        !japaneseTestimonial ||
        japaneseTestimonial.rating !== testimonial.rating
      ) {
        conflicts.push(`${slug}: testimonial ${index + 1} differs by locale`);
        return key;
      }
      const record = {
        author: {
          en: testimonial.author,
          ja: japaneseTestimonial.author,
        },
        key,
        propertySourceUrl: en.sourceUrl,
        quote: { en: testimonial.quote, ja: japaneseTestimonial.quote },
        rating: testimonial.rating,
      };
      testimonials.push({ ...record, hash: hashValue(record) });
      return key;
    });
    const booking = getBookingPlan(en, conflicts);
    const homepageImageUrl = Object.hasOwn(propertyHomepageImages, slug)
      ? propertyHomepageImages[
          slug as keyof typeof propertyHomepageImages
        ]
      : undefined;
    if (homepageImageUrl) {
      addMediaCandidate(mediaCandidates, homepageImageUrl, {
        alt: { en: en.name, ja: ja.name },
        decorative: false,
        priority: 50,
        role: `${slug}:homepage`,
      });
    }

    for (const [index, image] of en.galleryImages.entries()) {
      const japaneseImage = ja.galleryImages[index];
      if (!japaneseImage || japaneseImage.url !== image.url) {
        conflicts.push(`${slug}: gallery image ${index + 1} differs by locale`);
        continue;
      }
      addMediaCandidate(mediaCandidates, image.url, {
        alt: { en: image.alt, ja: japaneseImage.alt },
        decorative: false,
        priority: 90,
        role: `${slug}:gallery:${index + 1}`,
      });
    }
    const hash = hashValue({
      amenityKeys,
      booking,
      listing,
      listingCopy,
      localized,
      homepageImageUrl,
      propertyImportVersion,
    });

    properties.push({
      amenityKeys,
      booking,
      citySlug,
      faqKeys,
      hash,
      ...(homepageImageUrl ? { homepageImageUrl } : {}),
      listing,
      listingCopy,
      localized,
      testimonialKeys,
    });
  }

  const media = finalizeMediaPlans(mediaCandidates, conflicts);

  return {
    amenities: [...amenities.values()].sort((a, b) =>
      a.key.localeCompare(b.key),
    ),
    cities: [...cities.values()].sort((a, b) => a.slug.localeCompare(b.slug)),
    conflicts: [...new Set(conflicts)],
    faqs,
    media,
    properties,
    testimonials,
  };
}

function buildSourceListings() {
  const listings = new Map<string, SourceListing>();

  for (const [index, listing] of hotels.entries()) {
    listings.set(listing.slug, {
      ...listing,
      propertyType: "hotel",
      sortOrder: getSourceSortOrder(listing, index),
    });
  }

  for (const [index, listing] of serviceApartments.entries()) {
    listings.set(listing.slug, {
      ...listing,
      propertyType: "service-apartment",
      sortOrder: getSourceSortOrder(listing, index),
    });
  }

  return listings;
}

function getSourceSortOrder(
  listing: PropertyListingSource,
  fallback: number,
) {
  return listing.sortOrder ?? fallback;
}

function getListingCopy(
  locale: Locale,
  propertyType: PropertyType,
  slug: string,
) {
  const content = getPropertyListingsContent(locale);
  const source =
    propertyType === "hotel"
      ? content.hotels.listings
      : content.serviceApartments.listings;
  const copy = (source as Record<string, ListingCopy>)[slug];

  if (!copy) {
    throw new Error(`${slug}: ${locale} listing copy is missing`);
  }

  return copy;
}

function addCityPlan(
  cities: Map<string, CityPlan>,
  slug: string,
  englishName: string,
  japaneseName: string,
) {
  if (cities.has(slug)) {
    return;
  }

  const localized = {
    en: getCityContent("en", englishName),
    ja: getCityContent("ja", englishName, japaneseName),
  };
  cities.set(slug, { hash: hashValue({ localized, slug }), localized, slug });
}

function getCityContent(locale: Locale, sourceName: string, name = sourceName) {
  const content = getPropertyListingsContent(locale);
  const hotelSeo = (
    content.hotels.cityMetadata as Record<string, ListingSeo | undefined>
  )[sourceName];
  const serviceApartmentSeo = (
    content.serviceApartments.cityMetadata as Record<
      string,
      ListingSeo | undefined
    >
  )[sourceName];

  return {
    ...(hotelSeo ? { hotelArchiveSeo: hotelSeo } : {}),
    name,
    ...(serviceApartmentSeo
      ? { serviceApartmentArchiveSeo: serviceApartmentSeo }
      : {}),
  };
}

function buildPropertyAmenities(
  amenities: Map<string, AmenityPlan>,
  mediaCandidates: Map<string, MediaCandidate[]>,
  conflicts: string[],
  localized: LocalizedPair<PropertyContent>,
) {
  return localized.en.featureGroups.map((group, groupIndex) => {
    const japaneseGroup = localized.ja.featureGroups[groupIndex];
    if (!japaneseGroup || japaneseGroup.items.length !== group.items.length) {
      conflicts.push(
        `${localized.en.slug}: amenity group ${groupIndex + 1} differs by locale`,
      );
      return [];
    }

    const category = getAmenityCategory(group.title);
    return group.items.map((item, itemIndex) => {
      const japaneseItem = japaneseGroup.items[itemIndex];
      const key = `${category}-${toKey(item.label)}`;
      if (!japaneseItem || japaneseItem.icon !== item.icon) {
        conflicts.push(
          `${localized.en.slug}: amenity ${groupIndex + 1}.${itemIndex + 1} differs by locale`,
        );
        return key;
      }
      const record = {
        category,
        ...(item.icon ? { iconUrl: item.icon } : {}),
        key,
        name: { en: item.label, ja: japaneseItem.label },
      };
      const existing = amenities.get(key);
      if (
        existing &&
        (existing.iconUrl !== record.iconUrl ||
          existing.name.en !== record.name.en ||
          existing.name.ja !== record.name.ja)
      ) {
        conflicts.push(`${key}: amenity identity maps to conflicting source data`);
      } else if (!existing) {
        amenities.set(key, { ...record, hash: hashValue(record) });
      }

      if (item.icon) {
        addMediaCandidate(mediaCandidates, item.icon, {
          alt: { en: "", ja: "" },
          decorative: true,
          priority: 0,
          role: `${localized.en.slug}:amenity:${key}`,
        });
      }
      return key;
    });
  });
}

function getAmenityCategory(title: string): AmenityCategory {
  const categories: Record<string, AmenityCategory> = {
    "Hotel Amenities": "property",
    "Room Amenities": "room",
    "Safety & Infrastructure": "safety",
    "Top Amenities": "featured",
  };
  const category = categories[title];
  if (!category) {
    throw new Error(`Unknown amenity group: ${title}`);
  }
  return category;
}

function getBookingPlan(property: PropertyContent, conflicts: string[]) {
  if (property.actionMode === "enquiry") {
    return { mode: "enquiry" } as const;
  }

  const config = getPropertyBookingConfig(property.slug);
  if (!config) {
    conflicts.push(`${property.slug}: booking provider configuration is missing`);
    return { mode: "booking" } as const;
  }

  return config.provider === "synxis"
    ? {
        mode: "booking" as const,
        provider: config.provider,
        providerChainId: config.chainId,
        providerPropertyId: config.hotelId,
      }
    : {
        mode: "booking" as const,
        provider: config.provider,
        providerPropertyId: config.hotelId,
      };
}

function addMediaCandidate(
  candidates: Map<string, MediaCandidate[]>,
  sourceUrl: string,
  candidate: MediaCandidate,
) {
  const url = normalizeMediaUrl(sourceUrl);
  const existing = candidates.get(url) ?? [];
  existing.push(candidate);
  candidates.set(url, existing);
}

function finalizeMediaPlans(
  candidates: Map<string, MediaCandidate[]>,
  conflicts: string[],
) {
  return [...candidates.entries()]
    .map(([url, urlCandidates]): MediaPlan => {
      const informative = urlCandidates.filter(({ decorative }) => !decorative);
      const decorative = informative.length === 0;
      const alt = decorative
        ? { en: "", ja: "" }
        : {
            en: chooseMediaAlt(url, "en", informative, conflicts),
            ja: chooseMediaAlt(url, "ja", informative, conflicts),
          };
      return {
        alt,
        decorative,
        recordId: hashText(url).slice(0, 24),
        roles: [...new Set(urlCandidates.map(({ role }) => role))],
        url,
      };
    })
    .sort((a, b) => a.url.localeCompare(b.url));
}

function chooseMediaAlt(
  url: string,
  locale: Locale,
  candidates: MediaCandidate[],
  conflicts: string[],
) {
  const highestPriority = Math.max(...candidates.map(({ priority }) => priority));
  const values = [
    ...new Set(
      candidates
        .filter(({ priority }) => priority === highestPriority)
        .map(({ alt }) => alt[locale].trim())
        .filter(Boolean),
    ),
  ];

  if (values.length !== 1) {
    conflicts.push(
      `${url}: expected one ${locale} alt at priority ${highestPriority}, found ${values.length}`,
    );
  }

  return values[0] ?? "";
}

function normalizeMediaUrl(value: string) {
  const url = new URL(value);
  if (url.protocol !== "https:" || !allowedMediaHosts.has(url.hostname)) {
    throw new Error(`Media source is not allowlisted: ${url.origin}`);
  }
  url.hash = "";
  return url.href;
}

function printPlan(plan: ImportPlan, options: CommandOptions) {
  const roleCounts: Record<string, number> = {};
  for (const media of plan.media) {
    for (const role of media.roles) {
      const kind = role.split(":")[1] ?? "unknown";
      roleCounts[kind] = (roleCounts[kind] ?? 0) + 1;
    }
  }

  process.stdout.write(
    `${JSON.stringify(
      {
        mode: options.apply ? "apply" : "dry-run",
        target: options.target ?? null,
        selectedSlugs: plan.properties.map(({ listing }) => listing.slug),
        source: {
          amenities: plan.amenities.length,
          cities: plan.cities.length,
          faqs: plan.faqs.length,
          media: plan.media.length,
          mediaRelationshipsByRole: roleCounts,
          properties: plan.properties.length,
          testimonials: plan.testimonials.length,
        },
        conflicts: plan.conflicts,
        guarantees: {
          deletes: false,
          publishes: false,
        },
      },
      null,
      2,
    )}\n`,
  );
}

function assertApplyTarget(
  options: CommandOptions,
): asserts options is CommandOptions & { target: "local" | "preview" } {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL must be set for an apply run.");
  }

  if (options.target === "local") {
    const hostname = new URL(connectionString).hostname;
    if (hostname !== "localhost" && hostname !== "127.0.0.1") {
      throw new Error("The local importer refuses non-local databases.");
    }
    if (process.env.BLOB_READ_WRITE_TOKEN?.trim()) {
      throw new Error(
        "The local importer refuses hosted Vercel Blob configuration. Use the ignored local Media store.",
      );
    }
    return;
  }

  if (options.target !== "preview") {
    throw new Error("Apply target is missing or unsupported.");
  }
  assertPreviewImportEnvironment();
}

async function applyImport(
  plan: ImportPlan,
  target: NonNullable<CommandOptions["target"]>,
) {
  const [{ default: config }, { getPayload }] = await Promise.all([
    import("@/payload.config"),
    import("payload"),
  ]);
  const payload = await getPayload({ config });
  const counts = createImportCounts();
  const references: ImportReferences = {
    amenities: new Map(),
    cities: new Map(),
    faqs: new Map(),
    media: new Map(),
    testimonials: new Map(),
  };

  try {
    const preparedFiles = await preflightImport(payload, plan, target);

    for (const media of plan.media) {
      references.media.set(
        media.url,
        await upsertMedia(
          payload,
          media,
          requirePreparedFile(preparedFiles, media.url),
          counts,
          target,
        ),
      );
    }

    for (const city of plan.cities) {
      references.cities.set(
        city.slug,
        await upsertLocalizedDraft({
          buildData: (locale) => ({
            ...city.localized[locale],
            importSource: createImportSource(city.slug, city.hash),
            slug: city.slug,
          }),
          collection: "cities",
          counts,
          hash: city.hash,
          recordId: city.slug,
          uniqueField: "slug",
          uniqueValue: city.slug,
          payload,
        }),
      );
    }

    for (const amenity of plan.amenities) {
      references.amenities.set(
        amenity.key,
        await upsertLocalizedDraft({
          buildData: (locale) => ({
            category: amenity.category,
            ...(amenity.iconUrl
              ? {
                  icon: requireReference(
                    references.media,
                    amenity.iconUrl,
                    "media",
                  ),
                }
              : {}),
            importSource: createImportSource(
              amenity.key,
              amenity.hash,
              amenity.iconUrl,
            ),
            key: amenity.key,
            name: amenity.name[locale],
          }),
          collection: "amenities",
          counts,
          hash: amenity.hash,
          recordId: amenity.key,
          uniqueField: "key",
          uniqueValue: amenity.key,
          payload,
        }),
      );
    }

    for (const faq of plan.faqs) {
      references.faqs.set(
        faq.key,
        await upsertLocalizedDraft({
          buildData: (locale) => ({
            answer: faq.answer[locale],
            importSource: createImportSource(
              faq.key,
              faq.hash,
              faq.propertySourceUrl,
            ),
            key: faq.key,
            question: faq.question[locale],
          }),
          collection: "faqs",
          counts,
          hash: faq.hash,
          recordId: faq.key,
          uniqueField: "key",
          uniqueValue: faq.key,
          payload,
        }),
      );
    }

    for (const testimonial of plan.testimonials) {
      references.testimonials.set(
        testimonial.key,
        await upsertLocalizedDraft({
          buildData: (locale) => ({
            author: testimonial.author[locale],
            evidenceNotes:
              "Imported as an unpublished candidate. Confirm the quote, attribution, rating, and public-use approval before publishing.",
            importSource: createImportSource(
              testimonial.key,
              testimonial.hash,
              testimonial.propertySourceUrl,
            ),
            key: testimonial.key,
            quote: testimonial.quote[locale],
            rating: testimonial.rating,
          }),
          collection: "testimonials",
          counts,
          hash: testimonial.hash,
          recordId: testimonial.key,
          uniqueField: "key",
          uniqueValue: testimonial.key,
          payload,
        }),
      );
    }

    for (const property of plan.properties) {
      await upsertLocalizedDraft({
        buildData: (locale, existing) =>
          buildPropertyData(property, locale, references, existing),
        collection: "properties",
        counts,
        hash: property.hash,
        recordId: property.listing.slug,
        uniqueField: "slug",
        uniqueValue: property.listing.slug,
        payload,
      });
    }

    const verification = await verifyAppliedImport(payload, plan, target);
    process.stdout.write(
      `${JSON.stringify({ applied: counts, verification }, null, 2)}\n`,
    );
  } catch (error) {
    process.stderr.write(
      `${JSON.stringify(
        {
          failed: true,
          partial: counts,
          reason: error instanceof Error ? error.message : String(error),
        },
        null,
        2,
      )}\n`,
    );
    throw error;
  } finally {
    await payload.destroy();
  }
}

async function preflightImport(
  payload: Payload,
  plan: ImportPlan,
  target: NonNullable<CommandOptions["target"]>,
) {
  const existingMedia = new Map<string, Record<string, unknown> | undefined>();

  for (const media of plan.media) {
    existingMedia.set(
      media.url,
      await findExisting({
        collection: "media",
        payload,
        recordId: media.recordId,
      }),
    );
  }
  for (const city of plan.cities) {
    const existing = await findExisting({
      collection: "cities",
      payload,
      recordId: city.slug,
      uniqueField: "slug",
      uniqueValue: city.slug,
    });
    assertSharedDependencyHash("cities", city.slug, existing, city.hash);
  }
  for (const amenity of plan.amenities) {
    const existing = await findExisting({
      collection: "amenities",
      payload,
      recordId: amenity.key,
      uniqueField: "key",
      uniqueValue: amenity.key,
    });
    assertSharedDependencyHash(
      "amenities",
      amenity.key,
      existing,
      amenity.hash,
    );
  }
  for (const faq of plan.faqs) {
    await findExisting({
      collection: "faqs",
      payload,
      recordId: faq.key,
      uniqueField: "key",
      uniqueValue: faq.key,
    });
  }
  for (const testimonial of plan.testimonials) {
    await findExisting({
      collection: "testimonials",
      payload,
      recordId: testimonial.key,
      uniqueField: "key",
      uniqueValue: testimonial.key,
    });
  }
  for (const property of plan.properties) {
    await findExisting({
      collection: "properties",
      payload,
      recordId: property.listing.slug,
      uniqueField: "slug",
      uniqueValue: property.listing.slug,
    });
  }

  const preparedFiles = new Map<string, PreparedFile>();
  const hostedMediaConflicts: string[] = [];
  let totalBytes = 0;
  for (
    let offset = 0;
    offset < plan.media.length;
    offset += mediaPreflightConcurrency
  ) {
    const batch = await Promise.all(
      plan.media
        .slice(offset, offset + mediaPreflightConcurrency)
        .map(async (media) => ({
          media,
          prepared: await prepareMediaFile(media.url),
        })),
    );

    for (const { media, prepared } of batch) {
      totalBytes += prepared.file.size;
      if (totalBytes > maximumPreparedMediaBytes) {
        throw new Error("Prepared Media exceeds the 250 MB single-property limit.");
      }
      preparedFiles.set(media.url, prepared);

      const existing = existingMedia.get(media.url);
      if (existing && target === "preview") {
        const existingHash = getImportHash(existing);
        if (!matchesImportHash(existingHash, getMediaImportHash(media, prepared))) {
          hostedMediaConflicts.push(media.url);
        }
      }
    }

    process.stderr.write(
      `Prepared Media ${Math.min(offset + batch.length, plan.media.length)}/${plan.media.length}\n`,
    );
  }

  if (hostedMediaConflicts.length > 0) {
    throw new Error(
      `${hostedMediaConflicts.length} hosted Media source${hostedMediaConflicts.length === 1 ? " has" : "s have"} changed after import; replacement requires a separate reviewed migration:\n${hostedMediaConflicts.join("\n")}`,
    );
  }

  return preparedFiles;
}

function assertSharedDependencyHash(
  collection: "amenities" | "cities",
  recordId: string,
  existing: Record<string, unknown> | undefined,
  expectedHash: string,
) {
  if (existing && !matchesImportHash(getImportHash(existing), expectedHash)) {
    throw new Error(
      `${collection}/${recordId}: shared dependency differs from its canonical imported content; normalize the source before applying.`,
    );
  }
}

function requirePreparedFile(
  preparedFiles: ReadonlyMap<string, PreparedFile>,
  sourceUrl: string,
) {
  const prepared = preparedFiles.get(sourceUrl);
  if (!prepared) {
    throw new Error(`${sourceUrl}: prepared Media is missing`);
  }
  return prepared;
}

function getMediaImportHash(plan: MediaPlan, prepared: PreparedFile) {
  return hashValue({
    alt: plan.alt,
    decorative: plan.decorative,
    sourceHash: prepared.sourceHash,
  });
}

async function upsertMedia(
  payload: Payload,
  plan: MediaPlan,
  prepared: PreparedFile,
  counts: ImportCounts,
  target: NonNullable<CommandOptions["target"]>,
) {
  const hash = getMediaImportHash(plan, prepared);
  const existing = await findExisting({
    collection: "media",
    payload,
    recordId: plan.recordId,
  });

  if (existing && matchesImportHash(getImportHash(existing), hash)) {
    counts.media.unchanged += 1;
    return getDocumentId(existing);
  }

  const importedAt = new Date().toISOString();
  const importSource = {
    hash,
    importedAt,
    recordId: plan.recordId,
    system: sourceSystem,
    url: plan.url,
  };
  const data = {
    alt: plan.alt.en,
    decorative: plan.decorative,
    importSource: {
      ...importSource,
      hash: `pending:${hash}`,
    },
    rightsNotes:
      "Imported from the current Ahuja public property page on owner instruction as an unpublished migration candidate. Confirm durable rights and credit before public cutover.",
  };
  if (existing && getImportHash(existing) === `pending:${hash}`) {
    if (typeof existing.url !== "string" || existing.url === plan.url) {
      throw new Error(`${plan.url}: pending Media is missing its stored file`);
    }
    const id = getDocumentId(existing);
    await updateDocument(
      payload,
      "media",
      id,
      {
        alt: plan.alt.ja,
        decorative: plan.decorative,
        importSource,
      },
      { locale: "ja" },
    );
    counts.media.updated += 1;
    return id;
  }
  if (existing && target === "preview") {
    throw new Error(
      `${plan.url}: hosted Media replacement requires a separate reviewed migration.`,
    );
  }
  const english = existing
    ? await updateDocument(payload, "media", getDocumentId(existing), data, {
        file: prepared.file,
        locale: "en",
        overwriteExistingFiles: true,
      })
    : await createDocument(payload, "media", data, {
        file: prepared.file,
        locale: "en",
      });
  const id = getDocumentId(english);

  await updateDocument(
    payload,
    "media",
    id,
    {
      alt: plan.alt.ja,
      decorative: plan.decorative,
      importSource,
    },
    { locale: "ja" },
  );
  counts.media[existing ? "updated" : "created"] += 1;
  return id;
}

async function upsertLocalizedDraft({
  buildData,
  collection,
  counts,
  hash,
  payload,
  recordId,
  uniqueField,
  uniqueValue,
}: {
  buildData: (
    locale: Locale,
    existing?: Record<string, unknown>,
  ) => Record<string, unknown>;
  collection: Exclude<ImportableCollection, "media">;
  counts: ImportCounts;
  hash: string;
  payload: Payload;
  recordId: string;
  uniqueField: string;
  uniqueValue: string;
}) {
  const existing = await findExisting({
    collection,
    payload,
    recordId,
    uniqueField,
    uniqueValue,
  });

  if (existing && getImportHash(existing) === hash) {
    counts[collection].unchanged += 1;
    return getDocumentId(existing);
  }

  const englishData = markImportPending(
    { ...buildData("en", existing), _status: "draft" },
    hash,
  );
  const english = existing
    ? await updateDocument(
        payload,
        collection,
        getDocumentId(existing),
        englishData,
        { draft: true, locale: "en" },
      )
    : await createDocument(payload, collection, englishData, {
        draft: true,
        locale: "en",
      });
  const id = getDocumentId(english);
  const japaneseData = { ...buildData("ja", english), _status: "draft" };

  await updateDocument(payload, collection, id, japaneseData, {
    draft: true,
    locale: "ja",
  });
  counts[collection][existing ? "updated" : "created"] += 1;
  return id;
}

async function findExisting({
  collection,
  payload,
  recordId,
  uniqueField,
  uniqueValue,
}: {
  collection: ImportableCollection;
  payload: Payload;
  recordId: string;
  uniqueField?: string;
  uniqueValue?: string;
}) {
  const sourceMatch = await findDocuments(payload, collection, {
    and: [
      { "importSource.recordId": { equals: recordId } },
      { "importSource.system": { equals: sourceSystem } },
    ],
  });

  if (sourceMatch.length > 1) {
    throw new Error(`${collection}/${recordId}: duplicate import provenance`);
  }
  if (sourceMatch[0]) {
    return sourceMatch[0];
  }

  if (uniqueField && uniqueValue) {
    const uniqueMatch = await findDocuments(payload, collection, {
      [uniqueField]: { equals: uniqueValue },
    });
    if (uniqueMatch.length > 0) {
      throw new Error(
        `${collection}/${uniqueValue}: existing record is not owned by ${sourceSystem}`,
      );
    }
  }

  return undefined;
}

async function findDocuments(
  payload: Payload,
  collection: ImportableCollection,
  where: Where,
  locale: Locale = "en",
) {
  const result: unknown = await payload.find({
    collection,
    depth: 0,
    draft: true,
    fallbackLocale: false,
    limit: 2,
    locale,
    overrideAccess: true,
    pagination: false,
    showHiddenFields: true,
    where,
  } as never);

  if (
    typeof result !== "object" ||
    result === null ||
    !("docs" in result) ||
    !Array.isArray(result.docs)
  ) {
    throw new Error(`Unexpected ${collection} query response`);
  }

  return result.docs.map(asDocument);
}

async function verifyAppliedImport(
  payload: Payload,
  plan: ImportPlan,
  target: NonNullable<CommandOptions["target"]>,
) {
  const properties: Array<Record<string, unknown>> = [];

  for (const property of plan.properties) {
    const where: Where = {
      and: [
        {
          "importSource.recordId": { equals: property.listing.slug },
        },
        { "importSource.system": { equals: sourceSystem } },
      ],
    };
    const english = (await findDocuments(payload, "properties", where, "en"))[0];
    const japanese = (await findDocuments(payload, "properties", where, "ja"))[0];

    if (!english || !japanese) {
      throw new Error(`${property.listing.slug}: localized pilot record is missing`);
    }
    assertDocumentValue(english, "_status", "draft", property.listing.slug);
    assertDocumentValue(japanese, "_status", "draft", property.listing.slug);
    assertDocumentValue(
      english,
      "name",
      property.localized.en.name,
      property.listing.slug,
    );
    assertDocumentValue(
      japanese,
      "name",
      property.localized.ja.name,
      property.listing.slug,
    );
    assertDocumentValue(
      english,
      "summary",
      property.localized.en.summary,
      property.listing.slug,
    );
    assertDocumentValue(
      japanese,
      "summary",
      property.localized.ja.summary,
      property.listing.slug,
    );

    for (const [field, expected] of [
      ["detailBlocks", property.localized.en.detailBlocks.length],
      ["featureGroups", property.localized.en.featureGroups.length],
      ["floorPlans", property.localized.en.floorPlans.length],
      ["galleryImages", property.localized.en.galleryImages.length],
      ["heroImages", property.localized.en.heroImages.length],
      [
        "heroImageFocalPoints",
        property.localized.en.heroImages.some(
          ({ focalX, focalY }) => focalX !== undefined && focalY !== undefined,
        )
          ? property.localized.en.heroImages.length
          : 0,
      ],
      ["nearbyGroups", property.localized.en.surroundings.length],
      ["relatedProperties", property.localized.en.relatedProperties.length],
      ["rooms", property.localized.en.roomTypes.length],
      ["faqs", property.faqKeys.length],
      ["testimonials", property.testimonialKeys.length],
    ] as const) {
      assertArrayLength(english, field, expected, property.listing.slug);
      assertArrayLength(japanese, field, expected, property.listing.slug);
    }
    assertLocalizedPropertyRows(
      english,
      property.localized.en,
      property.listing.slug,
    );
    assertLocalizedPropertyRows(
      japanese,
      property.localized.ja,
      property.listing.slug,
    );

    properties.push({
      locales: ["en", "ja"],
      propertyType: property.listing.propertyType,
      slug: property.listing.slug,
      status: "draft",
    });
  }

  const anonymousResult: unknown = await payload.find({
    collection: "properties",
    draft: false,
    fallbackLocale: false,
    limit: plan.properties.length,
    locale: "en",
    overrideAccess: false,
    pagination: false,
    where: {
      slug: {
        in: plan.properties.map(({ listing }) => listing.slug),
      },
    },
  });
  const anonymousDocuments = getResultDocuments(anonymousResult, "properties");
  if (anonymousDocuments.length !== 0) {
    throw new Error("Draft pilot Properties are visible to anonymous reads");
  }

  const importedMedia = new Map<string, Record<string, unknown>>();
  const storedUrls = new Set<string>();
  let deliveredMedia = 0;
  const expectedBlobHostname =
    target === "preview"
      ? getVercelBlobPublicHostname(
          requireEnvironmentValue("BLOB_READ_WRITE_TOKEN"),
        )
      : undefined;
  for (const plannedMedia of plan.media) {
    const sourceUrl = normalizeMediaUrl(plannedMedia.url);
    const recordId = hashText(sourceUrl).slice(0, 24);
    const media = (
      await findDocuments(payload, "media", {
        and: [
          { "importSource.recordId": { equals: recordId } },
          { "importSource.system": { equals: sourceSystem } },
        ],
      })
    )[0];
    if (!media || typeof media.url !== "string" || media.url === sourceUrl) {
      throw new Error(`${sourceUrl}: imported Media URL is missing`);
    }
    if (storedUrls.has(media.url)) {
      throw new Error(`${sourceUrl}: imported Media URL is not unique`);
    }
    if (expectedBlobHostname) {
      const storedUrl = new URL(media.url);
      if (storedUrl.protocol !== "https:" || storedUrl.hostname !== expectedBlobHostname) {
        throw new Error(`${sourceUrl}: imported Media is outside Preview Blob`);
      }
      await assertImageDelivery(media.url, sourceUrl);
      deliveredMedia += 1;
    }
    storedUrls.add(media.url);
    importedMedia.set(sourceUrl, media);

  }

  const mediaSamples = [...importedMedia.values()].slice(0, 3).map((media) => ({
    filename: media.filename,
    storedUrl: media.url,
  }));

  return {
    anonymousPublishedProperties: anonymousDocuments.length,
    deliveredMedia,
    importedMedia: importedMedia.size,
    mediaSamples,
    properties,
  };
}

function requireEnvironmentValue(name: string) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} is required`);
  }
  return value;
}

async function assertImageDelivery(storedUrl: string, sourceUrl: string) {
  const response = await fetch(storedUrl, {
    redirect: "error",
    signal: AbortSignal.timeout(30_000),
  });
  if (response.status !== 200) {
    throw new Error(`${sourceUrl}: Preview Blob returned ${response.status}`);
  }
  if (!response.headers.get("content-type")?.startsWith("image/")) {
    throw new Error(`${sourceUrl}: Preview Blob did not return an image`);
  }
  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error(`${sourceUrl}: Preview Blob returned no body`);
  }
  const first = await reader.read();
  await reader.cancel();
  if (first.done || !first.value?.byteLength) {
    throw new Error(`${sourceUrl}: Preview Blob returned an empty image`);
  }
}

function assertLocalizedPropertyRows(
  document: Record<string, unknown>,
  expected: PropertyContent,
  slug: string,
) {
  const actualDetails = getRows(document, "detailBlocks").map((row) => {
    if (row.blockType === "heading") {
      return {
        level: Number(row.level),
        text: row.text,
        type: "heading",
      };
    }
    if (row.blockType === "paragraph") {
      return {
        ...(typeof row.lead === "string" && row.lead
          ? { lead: row.lead }
          : {}),
        text: row.text,
        type: "paragraph",
      };
    }
    if (row.blockType === "list") {
      return {
        items: getRows(row, "items").map((item) => ({
          ...(typeof item.lead === "string" && item.lead
            ? { lead: item.lead }
            : {}),
          text: item.text,
        })),
        ordered: row.ordered,
        type: "list",
      };
    }
    throw new Error(`${slug}: imported detail block type is invalid`);
  });
  const actualFeatureGroups = getRows(document, "featureGroups").map((row) => ({
    itemCount: Array.isArray(row.amenities) ? row.amenities.length : 0,
    title: row.title,
  }));
  const actualRooms = getRows(document, "rooms").map((row) => ({
    description: row.description,
    features: getRows(row, "features").map(({ label }) => label),
    imageCount: Array.isArray(row.images) ? row.images.length : 0,
    name: row.name,
  }));
  const actualFloorPlans = getRows(document, "floorPlans").map((row) => ({
    description: row.description,
    name: row.name,
  }));
  const actualNearbyGroups = getRows(document, "nearbyGroups").map((row) => ({
    heading: row.heading,
    places: getRows(row, "places").map(({ distance, name }) => ({
      distance,
      name,
    })),
  }));
  const actualRelatedProperties = getRows(document, "relatedProperties").map(
    ({ propertyType, slug }) => ({ propertyType, slug }),
  );
  const expectedRows = {
    detailBlocks: expected.detailBlocks,
    featureGroups: expected.featureGroups.map((group) => ({
      itemCount: group.items.length,
      title: group.title,
    })),
    floorPlans: expected.floorPlans.map(({ description, name }) => ({
      description,
      name,
    })),
    nearbyGroups: expected.surroundings.map((group) => ({
      heading: group.heading,
      places: group.items,
    })),
    relatedProperties: expected.relatedProperties,
    rooms: expected.roomTypes.map((room) => ({
      description: room.description,
      features: room.features,
      imageCount: room.images.length,
      name: room.name,
    })),
  };
  const actualRows = {
    detailBlocks: actualDetails,
    featureGroups: actualFeatureGroups,
    floorPlans: actualFloorPlans,
    nearbyGroups: actualNearbyGroups,
    relatedProperties: actualRelatedProperties,
    rooms: actualRooms,
  };

  if (stableStringify(actualRows) !== stableStringify(expectedRows)) {
    throw new Error(`${slug}: localized nested Property rows do not match source`);
  }
}

function assertDocumentValue(
  document: Record<string, unknown>,
  field: string,
  expected: unknown,
  slug: string,
) {
  if (document[field] !== expected) {
    throw new Error(`${slug}: ${field} failed localized import verification`);
  }
}

function assertArrayLength(
  document: Record<string, unknown>,
  field: string,
  expected: number,
  slug: string,
) {
  const value = document[field];
  if (!Array.isArray(value) || value.length !== expected) {
    throw new Error(
      `${slug}: ${field} expected ${expected} rows after import, found ${Array.isArray(value) ? value.length : "none"}`,
    );
  }
}

function getResultDocuments(result: unknown, collection: string) {
  if (
    typeof result !== "object" ||
    result === null ||
    !("docs" in result) ||
    !Array.isArray(result.docs)
  ) {
    throw new Error(`Unexpected ${collection} query response`);
  }
  return result.docs.map(asDocument);
}

async function createDocument(
  payload: Payload,
  collection: ImportableCollection,
  data: Record<string, unknown>,
  options: {
    draft?: boolean;
    file?: File;
    locale: Locale;
  },
) {
  const result: unknown = await payload.create({
    collection,
    context: { disableRevalidate: true },
    data,
    draft: options.draft,
    file: options.file,
    fallbackLocale: false,
    locale: options.locale,
    overrideAccess: true,
    showHiddenFields: true,
  } as never);
  return asDocument(result);
}

async function updateDocument(
  payload: Payload,
  collection: ImportableCollection,
  id: Id,
  data: Record<string, unknown>,
  options: {
    draft?: boolean;
    file?: File;
    locale: Locale;
    overwriteExistingFiles?: boolean;
  },
) {
  const result: unknown = await payload.update({
    collection,
    context: { disableRevalidate: true },
    data,
    draft: options.draft,
    fallbackLocale: false,
    file: options.file,
    id,
    locale: options.locale,
    overrideAccess: true,
    overwriteExistingFiles: options.overwriteExistingFiles,
    showHiddenFields: true,
  } as never);
  return asDocument(result);
}

function buildPropertyData(
  plan: PropertyPlan,
  locale: Locale,
  references: ImportReferences,
  existing?: Record<string, unknown>,
) {
  const content = plan.localized[locale];
  const listingCopy = plan.listingCopy[locale];
  const detailRows = getRows(existing, "detailBlocks");
  const featureGroupRows = getRows(existing, "featureGroups");
  const roomRows = getRows(existing, "rooms");
  const floorPlanRows = getRows(existing, "floorPlans");
  const heroImageFocalPointRows = getRows(existing, "heroImageFocalPoints");
  const nearbyRows = getRows(existing, "nearbyGroups");
  const relatedPropertyRows = getRows(existing, "relatedProperties");

  return {
    booking: plan.booking,
    city: requireReference(references.cities, plan.citySlug, "city"),
    detailBlocks: content.detailBlocks.map((block, index) => {
      const row = detailRows[index];
      if (block.type === "heading") {
        return withExistingId(
          {
            blockType: "heading",
            level: String(block.level),
            text: block.text,
          },
          row,
        );
      }
      if (block.type === "paragraph") {
        return withExistingId(
          {
            ...(block.lead ? { lead: block.lead } : {}),
            blockType: "paragraph",
            text: block.text,
          },
          row,
        );
      }

      const itemRows = getRows(row, "items");
      return withExistingId(
        {
          blockType: "list",
          items: block.items.map((item, itemIndex) =>
            withExistingId(
              {
                ...(item.lead ? { lead: item.lead } : {}),
                text: item.text,
              },
              itemRows[itemIndex],
            ),
          ),
          ordered: block.ordered,
        },
        row,
      );
    }),
    faqs: plan.faqKeys.map((key) =>
      requireReference(references.faqs, key, "FAQ"),
    ),
    featureGroups: content.featureGroups.map((group, index) =>
      withExistingId(
        {
          amenities: plan.amenityKeys[index]!.map((key) =>
            requireReference(references.amenities, key, "amenity"),
          ),
          title: group.title,
        },
        featureGroupRows[index],
      ),
    ),
    floorPlans: content.floorPlans.map((floorPlan, index) =>
      withExistingId(
        {
          description: floorPlan.description,
          image: requireReference(references.media, floorPlan.image, "media"),
          key: `floor-plan-${index + 1}`,
          name: floorPlan.name,
        },
        floorPlanRows[index],
      ),
    ),
    googleReviewsUrl: content.googleReviewsUrl || undefined,
    galleryImages: content.galleryImages.map(({ url }) =>
      requireReference(references.media, url, "media"),
    ),
    heroImages: content.heroImages.map(({ url }) =>
      requireReference(references.media, url, "media"),
    ),
    heroImageFocalPoints: content.heroImages.some(
      ({ focalX, focalY }) => focalX !== undefined && focalY !== undefined,
    )
      ? content.heroImages.map((image, index) =>
          withExistingId(
            {
              x: image.focalX ?? 50,
              y: image.focalY ?? 50,
            },
            heroImageFocalPointRows[index],
          ),
        )
      : [],
    ...(plan.homepageImageUrl
      ? {
          homepageImage: requireReference(
            references.media,
            plan.homepageImageUrl,
            "media",
          ),
        }
      : {}),
    importSource: createImportSource(
      plan.listing.slug,
      plan.hash,
      content.sourceUrl,
    ),
    listingAccessibleName: listingCopy.accessibleName,
    listingImage: requireReference(
      references.media,
      plan.listing.image,
      "media",
    ),
    listingTitle: listingCopy.title,
    mapEmbedUrl: content.mapEmbedUrl || undefined,
    name: content.name,
    nearbyGroups: content.surroundings.map((group, index) => {
      const placeRows = getRows(nearbyRows[index], "places");
      return withExistingId(
        {
          heading: group.heading,
          places: group.items.map((item, itemIndex) =>
            withExistingId(item, placeRows[itemIndex]),
          ),
        },
        nearbyRows[index],
      );
    }),
    propertyType: content.propertyType,
    relatedProperties: content.relatedProperties.map((property, index) =>
      withExistingId(property, relatedPropertyRows[index]),
    ),
    rooms: content.roomTypes.map((room, index) => {
      const featureRows = getRows(roomRows[index], "features");
      return withExistingId(
        {
          description: room.description,
          features: room.features.map((label, featureIndex) =>
            withExistingId({ label }, featureRows[featureIndex]),
          ),
          images: room.images.map(({ url }) =>
            requireReference(references.media, url, "media"),
          ),
          key: `room-${index + 1}`,
          name: room.name,
        },
        roomRows[index],
      );
    }),
    seo: {
      description: content.seo.description,
      image: requireReference(references.media, content.seo.image, "media"),
      title: content.seo.title,
    },
    slug: content.slug,
    sortOrder: plan.listing.sortOrder,
    summary: content.summary,
    testimonials: plan.testimonialKeys.map((key) =>
      requireReference(references.testimonials, key, "testimonial"),
    ),
  };
}

function withExistingId(
  value: Record<string, unknown>,
  existing?: Record<string, unknown>,
) {
  const id = existing?.id;
  return typeof id === "string" || typeof id === "number"
    ? { ...value, id }
    : value;
}

function getRows(document: unknown, field: string) {
  if (typeof document !== "object" || document === null) {
    return [];
  }
  const value = (document as Record<string, unknown>)[field];
  return Array.isArray(value) ? value.map(asDocument) : [];
}

function requireReference(
  references: Map<string, Id>,
  key: string,
  label: string,
) {
  const normalizedKey = label === "media" ? normalizeMediaUrl(key) : key;
  const id = references.get(normalizedKey);
  if (id === undefined) {
    throw new Error(`${label} reference is missing for ${key}`);
  }
  return id;
}

function createImportSource(recordId: string, hash: string, url?: string) {
  return {
    hash,
    importedAt: new Date().toISOString(),
    recordId,
    system: sourceSystem,
    ...(url ? { url } : {}),
  };
}

function markImportPending(data: Record<string, unknown>, hash: string) {
  const importSource = data.importSource;
  if (typeof importSource !== "object" || importSource === null) {
    throw new Error("Imported draft data is missing provenance");
  }

  return {
    ...data,
    importSource: {
      ...(importSource as Record<string, unknown>),
      hash: `pending:${hash}`,
    },
  };
}

async function prepareMediaFile(sourceUrl: string): Promise<PreparedFile> {
  const response = await fetch(sourceUrl, {
    headers: {
      "user-agent": "AhujaResidencesMigration/1.0",
    },
    redirect: "follow",
    signal: AbortSignal.timeout(30_000),
  });

  if (!response.ok) {
    throw new Error(`${sourceUrl}: media request returned ${response.status}`);
  }
  normalizeMediaUrl(response.url);

  const declaredLength = Number(response.headers.get("content-length"));
  if (declaredLength > maximumMediaBytes) {
    throw new Error(`${sourceUrl}: media exceeds the 30 MB import limit`);
  }

  const source = await readResponseWithLimit(response, sourceUrl);
  if (source.byteLength === 0 || source.byteLength > maximumMediaBytes) {
    throw new Error(`${sourceUrl}: media is empty or exceeds the 30 MB limit`);
  }

  const image = sharp(source, { animated: true, limitInputPixels: 40_000_000 });
  const metadata = await image.metadata();
  const format = metadata.format;
  let data = source;
  let extension: "avif" | "jpeg" | "png" | "webp";
  let mimetype: "image/avif" | "image/jpeg" | "image/png" | "image/webp";

  if (format === "svg") {
    data = await sharp(source, { limitInputPixels: 40_000_000 }).png().toBuffer();
    extension = "png";
    mimetype = "image/png";
  } else if (format === "gif") {
    data = await image.webp({ quality: 90 }).toBuffer();
    extension = "webp";
    mimetype = "image/webp";
  } else if (format === "jpeg") {
    extension = "jpeg";
    mimetype = "image/jpeg";
  } else if (format === "png") {
    extension = "png";
    mimetype = "image/png";
  } else if (format === "webp") {
    extension = "webp";
    mimetype = "image/webp";
  } else if (format === "heif") {
    data = await image.avif({ quality: 80 }).toBuffer();
    extension = "avif";
    mimetype = "image/avif";
  } else {
    throw new Error(`${sourceUrl}: unsupported image format ${format ?? "unknown"}`);
  }

  if (data.byteLength > maximumMediaBytes) {
    throw new Error(`${sourceUrl}: converted media exceeds the 30 MB import limit`);
  }

  const filename = createMediaFilename(sourceUrl, extension);
  return {
    file: {
      data,
      mimetype,
      name: filename,
      size: data.byteLength,
    },
    sourceHash: hashBuffer(source),
  };
}

async function readResponseWithLimit(response: Response, sourceUrl: string) {
  if (!response.body) {
    throw new Error(`${sourceUrl}: media response has no body`);
  }

  const reader = response.body.getReader();
  const chunks: Buffer[] = [];
  let size = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    size += value.byteLength;
    if (size > maximumMediaBytes) {
      await reader.cancel();
      throw new Error(`${sourceUrl}: media exceeds the 30 MB import limit`);
    }
    chunks.push(Buffer.from(value));
  }

  return Buffer.concat(chunks, size);
}

function createMediaFilename(sourceUrl: string, extension: string) {
  const pathname = new URL(sourceUrl).pathname;
  const originalName = path.basename(decodeURIComponent(pathname));
  const stem = originalName
    .replace(/\.[^.]+$/, "")
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase()
    .slice(0, 80);
  return `${stem || "property-media"}-${hashText(sourceUrl).slice(0, 10)}.${extension}`;
}

function getImportHash(document: Record<string, unknown>) {
  const importSource = document.importSource;
  if (typeof importSource !== "object" || importSource === null) {
    return undefined;
  }
  const hash = (importSource as Record<string, unknown>).hash;
  return typeof hash === "string" ? hash : undefined;
}

function getDocumentId(document: Record<string, unknown>): Id {
  const id = document.id;
  if (typeof id !== "number" && typeof id !== "string") {
    throw new Error("Payload document is missing its ID");
  }
  return id;
}

function asDocument(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("Expected a Payload document object");
  }
  return value as Record<string, unknown>;
}

function createImportCounts(): ImportCounts {
  const empty = () => ({ created: 0, unchanged: 0, updated: 0 });
  return {
    amenities: empty(),
    cities: empty(),
    faqs: empty(),
    media: empty(),
    properties: empty(),
    testimonials: empty(),
  };
}

function toKey(value: string) {
  const key = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!key) {
    throw new Error(`Cannot create a stable key from ${value}`);
  }
  return key;
}

function hashValue(value: unknown) {
  return hashText(stableStringify(value));
}

function hashText(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function hashBuffer(value: Buffer) {
  return createHash("sha256").update(value).digest("hex");
}

function stableStringify(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(",")}]`;
  }
  if (typeof value === "object" && value !== null) {
    return `{${Object.entries(value)
      .filter(([, child]) => child !== undefined)
      .sort(([left], [right]) => left.localeCompare(right))
      .map(
        ([key, child]) =>
          `${JSON.stringify(key)}:${stableStringify(child)}`,
      )
      .join(",")}}`;
  }
  return JSON.stringify(value);
}
