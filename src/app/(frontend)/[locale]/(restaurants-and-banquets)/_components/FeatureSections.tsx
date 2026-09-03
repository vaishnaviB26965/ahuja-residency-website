import Image from "next/image";
import type { CSSProperties } from "react";
import { addDesignReviewToHref, type SiteDesign } from "@/design-review";
import { Link } from "@/i18n/navigation";

type ContentLink = {
  href: string;
  label: string;
};

type FeatureDimensions = {
  desktopColumnWidth?: number;
  desktopEndInset?: number;
  desktopGap?: number;
  desktopHeight: number;
  desktopImageHeight: number;
  desktopImageWidth: number;
  mobileHeight: number;
  mobileImageHeight: number;
  mobileImageWidth?: number;
  tabletHeight?: number;
  tabletImageHeight?: number;
  tabletImageWidth?: number;
};

type FeaturePresentation = Pick<FeatureItem, "dimensions" | "tone"> &
  Partial<
    Pick<
      FeatureItem,
      | "imageSide"
      | "mobileImagePosition"
      | "tabletImagePosition"
    >
  >;

type FeatureContent = Omit<FeatureItem, keyof FeaturePresentation>;

export type FeatureItem = {
  alt: string;
  description: readonly string[];
  details?: readonly { label: string; value: string }[];
  dimensions: FeatureDimensions;
  eyebrow?: string;
  image: string;
  imageSide?: "left" | "right";
  link?: ContentLink;
  mobileImagePosition?: "after" | "before";
  tabletImagePosition?: "after" | "before";
  title: string;
  tone: "blue" | "sage";
};

export function withFeaturePresentations(
  items: readonly FeatureContent[],
  presentations: readonly FeaturePresentation[],
): FeatureItem[] {
  if (items.length !== presentations.length) {
    throw new Error("Each feature item must have presentation dimensions.");
  }

  return items.map((item, index) => ({
    ...item,
    ...presentations[index]!,
  }));
}

type FeatureVariant = "banquet" | "editorial" | "meeting";

const featureActionClassName =
  "font-display bg-brand inline-flex min-h-[50px] items-center justify-center rounded-[25px] px-[30px] text-sm uppercase text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function FeatureSections({
  design,
  idPrefix,
  items,
  mobileGap = false,
  variant = "editorial",
}: {
  design?: SiteDesign;
  idPrefix: string;
  items: readonly FeatureItem[];
  mobileGap?: boolean;
  variant?: FeatureVariant;
}) {
  return (
    <div
      className={
        mobileGap
          ? "space-y-10 sm:space-y-[50px] nav:space-y-0"
          : "sm:space-y-[50px] nav:space-y-0"
      }
    >
      {items.map((item, index) => {
        const titleId = `${idPrefix}-${index + 1}`;
        const dimensions = getFeatureStyles(item.dimensions);

        return (
          <section
            aria-labelledby={titleId}
            className={`feature-panel ${item.tone === "sage" ? "bg-panel-sage" : "bg-panel-blue"}`}
            key={titleId}
            style={dimensions}
          >
            <div
              className={`feature-panel-inner content-scroll-reveal ${
                item.imageSide === "right"
                  ? "feature-panel-image-right"
                  : "feature-panel-image-left"
              }`}
            >
              <div
                className={`feature-panel-image relative overflow-hidden ${
                  item.mobileImagePosition === "after"
                    ? "feature-panel-image-after"
                    : ""
                } ${
                  item.tabletImagePosition === "after"
                    ? "feature-panel-image-tablet-after"
                    : ""
                }`}
              >
                <Image
                  alt={item.alt}
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  src={item.image}
                />
              </div>
              <div className="feature-panel-copy flex flex-col justify-center">
                {item.eyebrow ? (
                  <p className={getEyebrowClassName(variant)}>{item.eyebrow}</p>
                ) : null}
                <h2
                  className={`font-display text-brand font-normal ${
                    item.eyebrow ? "mt-3" : ""
                  } ${getTitleClassName(variant)}`}
                  id={titleId}
                >
                  {item.title}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-[1.7] text-black">
                  {item.description.map((paragraph, paragraphIndex) => (
                    <p key={`${titleId}-description-${paragraphIndex}`}>
                      {paragraph}
                    </p>
                  ))}
                </div>
                {item.details ? (
                  <dl
                    className={`text-base leading-[1.7] text-black ${
                      variant === "editorial"
                        ? "mt-5 space-y-2"
                        : "mt-4 space-y-1"
                    }`}
                  >
                    {item.details.map((detail) => (
                      <div key={detail.label}>
                        <dt className="inline font-medium">{detail.label}: </dt>
                        <dd className="inline">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {item.link ? (
                  <FeatureAction
                    className={`${featureActionClassName} self-start ${
                      variant === "editorial" ? "mt-7" : "mt-5"
                    }`}
                    design={design}
                    link={item.link}
                  />
                ) : null}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

function FeatureAction({
  className,
  design,
  link,
}: {
  className: string;
  design?: SiteDesign;
  link: ContentLink;
}) {
  if (link.href.startsWith("/")) {
    return (
      <Link
        className={className}
        href={design ? addDesignReviewToHref(link.href, design) : link.href}
      >
        {link.label}
      </Link>
    );
  }

  return (
    <a className={className} href={link.href}>
      {link.label}
    </a>
  );
}

function getEyebrowClassName(variant: FeatureVariant) {
  return `font-display text-brand font-normal ${
    variant === "editorial"
      ? "text-sm uppercase"
      : "text-[1.375rem] leading-none uppercase sm:text-[1.5625rem]"
  }`;
}

function getFeatureStyles(dimensions: FeatureDimensions) {
  return {
    "--feature-desktop-column-width": `${
      dimensions.desktopColumnWidth ?? dimensions.desktopImageWidth
    }px`,
    "--feature-desktop-end-inset": `${dimensions.desktopEndInset ?? 0}px`,
    "--feature-desktop-gap": `${dimensions.desktopGap ?? 40}px`,
    "--feature-desktop-height": `${dimensions.desktopHeight}px`,
    "--feature-desktop-image-height": `${dimensions.desktopImageHeight}px`,
    "--feature-desktop-image-width": `${dimensions.desktopImageWidth}px`,
    "--feature-mobile-height": `${dimensions.mobileHeight}px`,
    "--feature-mobile-image-height": `${dimensions.mobileImageHeight}px`,
    "--feature-mobile-image-width": `${dimensions.mobileImageWidth ?? 350}px`,
    "--feature-tablet-height": `${
      dimensions.tabletHeight ?? dimensions.mobileHeight
    }px`,
    "--feature-tablet-image-height": `${
      dimensions.tabletImageHeight ?? dimensions.mobileImageHeight
    }px`,
    "--feature-tablet-image-width": `${
      dimensions.tabletImageWidth ?? dimensions.mobileImageWidth ?? 350
    }px`,
  } as CSSProperties;
}

function getTitleClassName(variant: FeatureVariant) {
  if (variant === "meeting") {
    return "text-[1.875rem] leading-none nav:text-[2.5rem]";
  }

  if (variant === "banquet") {
    return "text-[2.125rem] leading-none nav:text-[2.5rem]";
  }

  return "text-[1.64rem] leading-[1.2]";
}
