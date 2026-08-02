import config from "@payload-config";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import { cache } from "react";

type PropertyType = "hotel" | "service-apartment";

const propertyTypeLabels: Record<PropertyType, string> = {
  hotel: "Hotel",
  "service-apartment": "Serviced apartment",
};

const findProperty = cache(async (slug: string, propertyType: PropertyType) => {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  const result = await payload.find({
    collection: "properties",
    draft: Boolean(user),
    limit: 1,
    overrideAccess: false,
    user: user ?? undefined,
    where: {
      and: [
        {
          slug: {
            equals: slug,
          },
        },
        {
          propertyType: {
            equals: propertyType,
          },
        },
      ],
    },
  });

  return result.docs[0] ?? null;
});

export async function getPropertyMetadata(
  slug: string,
  propertyType: PropertyType,
): Promise<Metadata> {
  const property = await findProperty(slug, propertyType);

  if (!property) {
    return {
      title: "Property not found | Ahuja Residences",
    };
  }

  return {
    title: `${property.name} | Ahuja Residences`,
    description: property.summary,
  };
}

export async function PropertyPage({
  slug,
  propertyType,
}: {
  slug: string;
  propertyType: PropertyType;
}) {
  const property = await findProperty(slug, propertyType);

  if (!property) {
    notFound();
  }

  const isDraft = property._status !== "published";

  return (
    <main
      className="flex min-h-screen items-center justify-center px-6 py-16"
      id="main-content"
    >
      <article
        className="border-rule bg-surface w-full max-w-3xl rounded-3xl border p-8 shadow-sm sm:p-12"
        aria-labelledby="property-name"
      >
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-brand text-sm font-semibold tracking-[0.16em] uppercase">
            Ahuja Residences · {propertyTypeLabels[propertyType]}
          </p>
          {isDraft ? (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
              Draft preview
            </span>
          ) : null}
        </div>
        <h1
          id="property-name"
          className="font-display text-brand mt-5 text-4xl leading-tight font-normal tracking-tight sm:text-5xl"
        >
          {property.name}
        </h1>
        <p className="text-muted mt-3 text-base font-medium">
          {property.city}
        </p>
        <p className="text-muted mt-7 max-w-2xl text-base leading-7 sm:text-lg">
          {property.summary}
        </p>
      </article>
    </main>
  );
}
