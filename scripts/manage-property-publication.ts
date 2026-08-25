import { isDeepStrictEqual } from "node:util";
import type { CollectionSlug, Payload, Where } from "payload";

import { assertPreviewImportEnvironment } from "@/cms/property-import-target";
import type { Locale } from "@/i18n/locales";

const sourceSystem = "frontend-property-snapshot";
const locales: Locale[] = ["en", "ja"];
const migrationAdministrator = {
  collection: "users",
  createdAt: "1970-01-01T00:00:00.000Z",
  email: "cms-migration@localhost.invalid",
  id: 0,
  role: "administrator",
  updatedAt: "1970-01-01T00:00:00.000Z",
};

type Id = number | string;
type PublicationAction = "publish" | "unpublish";
type PublicationCollection = Extract<
  CollectionSlug,
  "amenities" | "cities" | "faqs" | "properties" | "testimonials"
>;

type CommandOptions = {
  action?: PublicationAction;
  slug?: string;
  target?: "local" | "preview";
};

type PublicationDocument = Record<string, unknown>;

type PublicationGraph = {
  dependencies: Array<{
    collection: Exclude<PublicationCollection, "properties">;
    document: PublicationDocument;
  }>;
  property: PublicationDocument;
};

const publicFields: Record<PublicationCollection, string[]> = {
  amenities: ["category", "icon", "key", "name"],
  cities: [
    "hotelArchiveSeo",
    "name",
    "serviceApartmentArchiveSeo",
    "slug",
  ],
  faqs: ["answer", "key", "question"],
  properties: [
    "address",
    "booking",
    "city",
    "coordinates",
    "detailBlocks",
    "faqs",
    "featureGroups",
    "floorPlans",
    "galleryImages",
    "googleReviewsUrl",
    "heroImages",
    "homepageImage",
    "listingAccessibleName",
    "listingImage",
    "listingTitle",
    "mapEmbedUrl",
    "name",
    "nearbyGroups",
    "propertyType",
    "relatedProperties",
    "rooms",
    "seo",
    "slug",
    "sortOrder",
    "summary",
    "testimonials",
  ],
  testimonials: ["author", "key", "quote", "rating"],
};

const options = parseArguments(process.argv.slice(2));
assertTarget(options);

const [{ default: config }, { getPayload }] = await Promise.all([
  import("@/payload.config"),
  import("payload"),
]);
const payload = await getPayload({ config });

try {
  const graph = await buildPublicationGraph(payload, options.slug);
  const result =
    options.action === "publish"
      ? await publishGraph(payload, graph)
      : await unpublishProperty(payload, graph);

  process.stdout.write(
    `${JSON.stringify(
      {
        action: options.action,
        result,
        slug: options.slug,
        target: options.target,
      },
      null,
      2,
    )}\n`,
  );
} finally {
  await payload.destroy();
}

function parseArguments(arguments_: string[]): CommandOptions {
  const options: CommandOptions = {};

  for (const argument of arguments_) {
    if (argument === "--action=publish") {
      options.action = "publish";
    } else if (argument === "--action=unpublish") {
      options.action = "unpublish";
    } else if (argument === "--target=local") {
      options.target = "local";
    } else if (argument === "--target=preview") {
      options.target = "preview";
    } else if (argument.startsWith("--slug=")) {
      const slug = argument.slice("--slug=".length).trim();
      if (!slug) {
        throw new Error("--slug requires a property slug.");
      }
      options.slug = slug;
    } else {
      throw new Error(`Unknown argument: ${argument}`);
    }
  }

  return options;
}

function assertTarget(
  options: CommandOptions,
): asserts options is Required<CommandOptions> {
  if (!options.action) {
    throw new Error("Publication requires --action=publish or --action=unpublish.");
  }
  if (!options.slug) {
    throw new Error("Publication requires exactly one --slug.");
  }
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("Publication requires DATABASE_URL.");
  }

  if (options.target === "local") {
    const hostname = new URL(connectionString).hostname;
    if (hostname !== "localhost" && hostname !== "127.0.0.1") {
      throw new Error("The local publication check refuses non-local databases.");
    }
    if (process.env.BLOB_READ_WRITE_TOKEN?.trim()) {
      throw new Error("The local publication check refuses hosted Blob credentials.");
    }
    return;
  }

  if (options.target !== "preview") {
    throw new Error("Publication requires --target=local or --target=preview.");
  }
  assertPreviewImportEnvironment();
}

async function buildPublicationGraph(
  payload: Payload,
  slug: string,
): Promise<PublicationGraph> {
  const matches = await findDocuments(payload, "properties", {
    and: [
      { slug: { equals: slug } },
      { "importSource.recordId": { equals: slug } },
      { "importSource.system": { equals: sourceSystem } },
    ],
  });
  if (matches.length !== 1) {
    throw new Error(`${slug}: expected one imported Property, found ${matches.length}.`);
  }
  const property = matches[0];
  assertImportedDocument(property, "properties", getDocumentId(property));
  const references = new Map<
    Exclude<PublicationCollection, "properties">,
    Set<Id>
  >([
    ["amenities", new Set()],
    ["cities", new Set([getRelationshipId(property.city, "city")])],
    ["faqs", new Set(getRelationshipIds(property.faqs, "faqs"))],
    [
      "testimonials",
      new Set(getRelationshipIds(property.testimonials, "testimonials")),
    ],
  ]);

  for (const group of getRows(property.featureGroups, "featureGroups")) {
    for (const id of getRelationshipIds(group.amenities, "amenities")) {
      references.get("amenities")?.add(id);
    }
  }

  const dependencies: PublicationGraph["dependencies"] = [];
  for (const collection of [
    "cities",
    "amenities",
    "faqs",
    "testimonials",
  ] as const) {
    for (const id of references.get(collection) ?? []) {
      const document = await findDocumentById(payload, collection, id, "en", true);
      assertImportedDocument(document, collection, id);
      dependencies.push({ collection, document });
    }
  }

  return { dependencies, property };
}

async function publishGraph(payload: Payload, graph: PublicationGraph) {
  const counts = { published: 0, unchanged: 0 };

  for (const { collection, document } of [
    ...graph.dependencies,
    { collection: "properties" as const, document: graph.property },
  ]) {
    const status = getStatus(document);
    if (status === "published") {
      counts.unchanged += 1;
      continue;
    }
    if (status !== "draft") {
      throw new Error(`${collection}/${getDocumentId(document)} has no draft status.`);
    }

    await publishDocument(payload, collection, document);
    counts.published += 1;
  }

  const property = await verifyPublicProperty(payload, graph.property);
  await verifyPublicDependencies(payload, graph.dependencies);
  return {
    ...counts,
    dependencies: graph.dependencies.length,
    property,
  };
}

async function publishDocument(
  payload: Payload,
  collection: PublicationCollection,
  document: PublicationDocument,
) {
  const id = getDocumentId(document);
  const expectedByLocale = new Map<Locale, Record<string, unknown>>();

  for (const locale of locales) {
    const latest = await findDocumentById(payload, collection, id, locale, true);
    expectedByLocale.set(locale, pickPublicFields(collection, latest));
  }

  await payload.update({
    collection,
    context: { disableRevalidate: true },
    data: { _status: "published" },
    draft: false,
    fallbackLocale: false,
    id,
    locale: "en",
    overrideAccess: true,
    showHiddenFields: true,
    user: migrationAdministrator,
  } as never);

  for (const locale of locales) {
    const published = await findDocumentById(
      payload,
      collection,
      id,
      locale,
      false,
    );
    const actual = pickPublicFields(collection, published);
    if (!isDeepStrictEqual(actual, expectedByLocale.get(locale))) {
      throw new Error(`${collection}/${id}: ${locale} content changed during publish.`);
    }
  }
}

async function unpublishProperty(payload: Payload, graph: PublicationGraph) {
  const id = getDocumentId(graph.property);
  const latest = await findDocumentById(payload, "properties", id, "en", true);
  if (getStatus(latest) === "draft") {
    await verifyPrivateProperty(payload, graph.property);
    return { unchanged: 1, unpublished: 0 };
  }
  if (getStatus(latest) !== "published") {
    throw new Error(`properties/${id} has no published status.`);
  }

  await payload.update({
    collection: "properties",
    context: { disableRevalidate: true },
    data: { _status: "draft" },
    draft: false,
    fallbackLocale: false,
    id,
    locale: "en",
    overrideAccess: true,
    showHiddenFields: true,
    unpublishAllLocales: true,
    user: migrationAdministrator,
  } as never);

  await verifyPrivateProperty(payload, graph.property);
  await verifyPublicDependencies(payload, graph.dependencies);
  return { unchanged: 0, unpublished: 1 };
}

async function verifyPublicProperty(
  payload: Payload,
  expected: PublicationDocument,
) {
  const slug = getString(expected.slug, "Property slug");
  const result: Record<string, string> = {};

  for (const locale of locales) {
    const documents = await findDocuments(
      payload,
      "properties",
      { slug: { equals: slug } },
      locale,
      false,
      false,
    );
    if (documents.length !== 1 || getStatus(documents[0]) !== "published") {
      throw new Error(`${slug}: expected one anonymous ${locale} Property.`);
    }
    result[locale] = getString(documents[0].name, `${slug} ${locale} name`);
  }

  return result;
}

async function verifyPrivateProperty(
  payload: Payload,
  expected: PublicationDocument,
) {
  const slug = getString(expected.slug, "Property slug");

  for (const locale of locales) {
    const documents = await findDocuments(
      payload,
      "properties",
      { slug: { equals: slug } },
      locale,
      false,
      false,
    );
    if (documents.length !== 0) {
      throw new Error(`${slug}: unpublished Property is visible in ${locale}.`);
    }
    const latest = await findDocumentById(
      payload,
      "properties",
      getDocumentId(expected),
      locale,
      true,
    );
    if (getStatus(latest) !== "draft") {
      throw new Error(`${slug}: latest ${locale} Property is not a draft.`);
    }
  }
}

async function verifyPublicDependencies(
  payload: Payload,
  dependencies: PublicationGraph["dependencies"],
) {
  for (const { collection, document } of dependencies) {
    const id = getDocumentId(document);
    for (const locale of locales) {
      const published = await findDocumentById(
        payload,
        collection,
        id,
        locale,
        false,
        false,
      );
      if (getStatus(published) !== "published") {
        throw new Error(`${collection}/${id}: ${locale} dependency is not public.`);
      }
    }
  }
}

async function findDocumentById(
  payload: Payload,
  collection: PublicationCollection,
  id: Id,
  locale: Locale,
  draft: boolean,
  overrideAccess = true,
) {
  const result: unknown = await payload.findByID({
    collection,
    depth: 0,
    draft,
    fallbackLocale: false,
    id,
    locale,
    overrideAccess,
    showHiddenFields: overrideAccess,
  } as never);
  return asDocument(result);
}

async function findDocuments(
  payload: Payload,
  collection: PublicationCollection,
  where: Where,
  locale: Locale = "en",
  draft = true,
  overrideAccess = true,
) {
  const result: unknown = await payload.find({
    collection,
    depth: 0,
    draft,
    fallbackLocale: false,
    limit: 2,
    locale,
    overrideAccess,
    pagination: false,
    showHiddenFields: overrideAccess,
    where,
  } as never);
  if (
    typeof result !== "object" ||
    result === null ||
    !("docs" in result) ||
    !Array.isArray(result.docs)
  ) {
    throw new Error(`Unexpected ${collection} query response.`);
  }
  return result.docs.map(asDocument);
}

function assertImportedDocument(
  document: PublicationDocument,
  collection: string,
  id: Id,
) {
  const importSource = asOptionalDocument(document.importSource);
  if (
    importSource?.system !== sourceSystem ||
    typeof importSource.hash !== "string" ||
    importSource.hash.startsWith("pending:")
  ) {
    throw new Error(`${collection}/${id}: dependency is not a finalized import.`);
  }
}

function pickPublicFields(
  collection: PublicationCollection,
  document: PublicationDocument,
) {
  return Object.fromEntries(
    publicFields[collection].map((field) => [field, document[field]]),
  );
}

function getRelationshipIds(value: unknown, field: string) {
  if (value === undefined || value === null) {
    return [];
  }
  if (!Array.isArray(value)) {
    throw new Error(`${field}: expected relationships.`);
  }
  return value.map((relationship) => getRelationshipId(relationship, field));
}

function getRelationshipId(value: unknown, field: string): Id {
  if (typeof value === "number" || typeof value === "string") {
    return value;
  }
  const document = asOptionalDocument(value);
  const id = document?.id;
  if (typeof id === "number" || typeof id === "string") {
    return id;
  }
  throw new Error(`${field}: relationship is missing its ID.`);
}

function getRows(value: unknown, field: string) {
  if (!Array.isArray(value)) {
    throw new Error(`${field}: expected rows.`);
  }
  return value.map((row) => {
    const document = asOptionalDocument(row);
    if (!document) {
      throw new Error(`${field}: expected row objects.`);
    }
    return document;
  });
}

function getDocumentId(document: PublicationDocument): Id {
  const id = document.id;
  if (typeof id !== "number" && typeof id !== "string") {
    throw new Error("Payload document is missing its ID.");
  }
  return id;
}

function getStatus(document: PublicationDocument) {
  return document._status;
}

function getString(value: unknown, label: string) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${label} is missing.`);
  }
  return value;
}

function asOptionalDocument(value: unknown) {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as PublicationDocument)
    : undefined;
}

function asDocument(value: unknown): PublicationDocument {
  const document = asOptionalDocument(value);
  if (!document) {
    throw new Error("Expected a Payload document object.");
  }
  return document;
}
