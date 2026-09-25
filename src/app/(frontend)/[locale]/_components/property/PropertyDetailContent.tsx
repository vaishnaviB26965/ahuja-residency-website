import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { isGoogleMapsEmbedUrl } from "@/cms/google-maps-url";
import type { SiteDesign } from "@/design-review";
import type {
  PropertyContent,
  PropertyDetailBlock,
} from "../../_data/propertyContent";
import { PropertyImageGrid } from "./PropertyImageGallery";
import { PropertyTestimonials } from "./PropertyTestimonials";
import { PropertyAmenitiesNew } from "./PropertyAmenitiesNew";

export async function PropertyDetailContent({
  design = "current",
  property,
}: {
  design?: SiteDesign;
  property: PropertyContent;
}) {
  const t = await getTranslations("propertyTemplate");
  const featureSections = property.featureGroups.map((group, groupIndex) => (
    <FeatureGroup group={group} index={groupIndex} key={group.title} />
  ));
  const roomSection = property.roomTypes.length > 0 ? (
    <PropertySection
      id="room-types"
      title={t(
        design === "new"
          ? property.propertyType === "hotel"
            ? "redesign.roomsHeading"
            : "redesign.apartmentsHeading"
          : "roomType",
      )}
    >
      <div className="space-y-14">
        {property.roomTypes.map((room, roomIndex) => (
          <article key={`${room.name}-${roomIndex}`}>
            <h3 className="font-display text-brand text-[1.7rem] font-normal">
              {room.name}
            </h3>
            {room.description ? (
              <p className="text-muted mt-4 text-base font-semibold">
                {room.description}
              </p>
            ) : null}
            {room.features.length > 0 ? (
              <ul className="text-muted mt-5 list-disc space-y-2 pl-8 font-semibold">
                {room.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            ) : null}
            {room.images.length > 0 ? (
              <PropertyImageGrid
                fallbackAlts={room.images.map((_, imageIndex) =>
                  t("contentImageAlt", {
                    index: imageIndex + 1,
                    title: `${property.name} ${room.name}`,
                  }),
                )}
                images={room.images}
                sizes={design === "new" ? "(min-width: 1280px) 16.25rem, (min-width: 861px) 55vw, (min-width: 501px) 92vw, calc(100vw - 40px)" : undefined}
                title={`${property.name} ${room.name}`}
              />
            ) : null}
          </article>
        ))}
      </div>
    </PropertySection>
  ) : null;
  const detailBlocks = design === "new" && property.redesignOverview
    ? property.detailBlocks.filter((block) => block.type === "list")
    : property.detailBlocks;
  const detailSection = detailBlocks.length > 0 ? (
    <PropertySection id="property-details" title={t("moreDetails")}>
      <PropertyDetails blocks={detailBlocks} />
    </PropertySection>
  ) : null;

  return (
    <div>
      {design === "new" ? (
        <>
          {detailSection}
          {roomSection}
          <PropertyAmenitiesNew groups={property.featureGroups} />
        </>
      ) : (
        <>
          {featureSections[0]}
          {roomSection}
          {featureSections.slice(1)}
          {detailSection}
        </>
      )}

      {property.mapEmbedUrl ? (
        <PropertySection
          id="location-map"
          title={t(design === "new" ? "redesign.location" : "locationMap")}
        >
          {isGoogleMapsEmbedUrl(property.mapEmbedUrl) ? (
            <iframe
              allowFullScreen
              className="h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={property.mapEmbedUrl}
              title={t("mapTitle", { propertyName: property.name })}
            />
          ) : (
            <a
              className="border-brand text-brand inline-flex min-h-11 items-center border px-5 py-3 font-semibold transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              href={property.mapEmbedUrl}
              rel="noreferrer"
              target="_blank"
            >
              {t("viewOnGoogleMaps", { propertyName: property.name })}
            </a>
          )}
        </PropertySection>
      ) : null}

      {property.surroundings.length > 0 ? (
        <PropertySection id="surroundings" title={t("surroundings")}>
          <div className="grid gap-10 sm:grid-cols-2">
            {property.surroundings.map((group, groupIndex) => (
              <section key={`${group.heading}-${groupIndex}`}>
                <h3 className="font-display text-brand text-2xl font-normal">
                  {group.heading || t("nearby")}
                </h3>
                <dl className="mt-4 divide-y divide-rule">
                  {group.items.map((item, itemIndex) => (
                    <div
                      className="flex items-start justify-between gap-4 py-3"
                      key={`${item.name}-${itemIndex}`}
                    >
                      <dt className="text-muted font-medium">{item.name}</dt>
                      <dd className="text-muted min-w-0 text-right">
                        {item.distance}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </PropertySection>
      ) : null}
    </div>
  );
}

export async function PropertySupplementaryContent({
  property,
}: {
  property: PropertyContent;
}) {
  const t = await getTranslations("propertyTemplate");

  return (
    <div>
      {property.floorPlans.length > 0 ? (
        <PropertySection id="floor-plans" title={t("floorPlans")}>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {property.floorPlans.map((plan, planIndex) => (
              <article
                className="border-rule overflow-hidden border bg-surface [contain-intrinsic-block-size:auto_380px] [content-visibility:auto]"
                key={`${plan.name}-${planIndex}`}
              >
                <div className="relative aspect-[4/3] bg-white">
                  <Image
                    alt={t("floorPlanAlt", {
                      planName: plan.name,
                      propertyName: property.name,
                    })}
                    className="object-contain p-3"
                    fill
                    sizes="(min-width: 1280px) 22vw, (min-width: 640px) 35vw, calc(100vw - 40px)"
                    src={plan.image}
                  />
                </div>
                <div className="border-rule border-t p-4">
                  <h3 className="text-brand font-semibold">{plan.name}</h3>
                  {plan.description ? (
                    <p className="text-muted mt-1 text-sm">{plan.description}</p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </PropertySection>
      ) : null}

      {property.faqs.length > 0 ? (
        <PropertySection id="property-faqs" title={t("faqs")}>
          <div className="border-rule border-t">
            {property.faqs.map((faq, faqIndex) => (
              <details
                className="group border-rule border-b"
                key={`${faq.question}-${faqIndex}`}
                open={faqIndex === 0}
              >
                <summary className="text-brand flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-2xl font-normal transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="text-muted max-w-3xl pb-5 leading-7">{faq.answer}</p>
              </details>
            ))}
          </div>
        </PropertySection>
      ) : null}

      <PropertyTestimonials testimonials={property.testimonials} />
    </div>
  );
}

function FeatureGroup({
  group,
  index,
}: {
  group: PropertyContent["featureGroups"][number];
  index: number;
}) {
  return (
    <PropertySection id={`amenities-${index + 1}`} title={group.title}>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 xl:grid-cols-4">
        {group.items.map((item, itemIndex) => (
          <li
            className="flex min-w-0 items-start gap-4"
            key={`${item.label}-${itemIndex}`}
          >
            {item.icon ? (
              <span className="relative mt-0.5 block h-8 w-8 shrink-0">
                <Image
                  alt=""
                  aria-hidden="true"
                  className="object-contain"
                  fill
                  sizes="32px"
                  src={item.icon}
                />
              </span>
            ) : null}
            <span className="text-muted text-[15px] leading-6 font-semibold">
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </PropertySection>
  );
}

export function PropertySection({
  children,
  id,
  title,
}: {
  children: React.ReactNode;
  id: string;
  title: string;
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="content-scroll-reveal border-rule border-b py-12 [contain-intrinsic-block-size:auto_480px] [content-visibility:auto]"
      id={id}
    >
      <h2
        className="font-display text-[#043955] text-[30px] leading-9 font-normal capitalize"
        id={`${id}-title`}
      >
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function PropertyDetails({ blocks }: { blocks: PropertyDetailBlock[] }) {
  return (
    <div className="text-muted space-y-5 text-base leading-7 font-medium">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return block.level === 3 ? (
            <h3
              className="font-display text-brand pt-5 text-[1.7rem] leading-tight font-normal first:pt-0"
              key={`${block.text}-${index}`}
            >
              {block.text}
            </h3>
          ) : (
            <h4
              className="text-ink pt-2 text-base font-bold first:pt-0"
              key={`${block.text}-${index}`}
            >
              {block.text}
            </h4>
          );
        }

        if (block.type === "list") {
          const List = block.ordered ? "ol" : "ul";

          return (
            <List
              className={`${block.ordered ? "list-decimal" : "list-disc"} space-y-2 pl-7`}
              key={`list-${index}`}
            >
              {block.items.map((item, itemIndex) => (
                <li key={`${item.lead ?? item.text}-${itemIndex}`}>
                  {item.lead ? <strong>{item.lead}: </strong> : null}
                  {item.text}
                </li>
              ))}
            </List>
          );
        }

        return (
          <p key={`${block.lead ?? block.text}-${index}`}>
            {block.lead ? <strong>{block.lead}: </strong> : null}
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
