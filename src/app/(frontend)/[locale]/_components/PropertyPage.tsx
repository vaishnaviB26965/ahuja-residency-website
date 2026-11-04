import Image from "next/image";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getContactContent } from "@/content/contact";
import type { SiteDesign } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import {
  localizedAbsoluteUrl,
  siteName,
  siteOrigin,
} from "@/i18n/public-urls.mjs";
import {
  getPropertyPath,
  type PropertyContent,
  type PropertyType,
} from "../_data/propertyContent";
import { getPropertyPageData } from "../_data/propertyPageData";
import { getRelatedPropertyListings } from "../_data/propertyListings";
import { PropertyActionCard } from "./property/PropertyActionCard";
import {
  PropertyDetailContent,
  PropertySupplementaryContent,
} from "./property/PropertyDetailContent";
import { PropertyHero } from "./property/PropertyHero";
import { PropertyGallery } from "./property/PropertyImageGallery";
import { PropertyRelatedProperties } from "./property/PropertyRelatedProperties";
import { PropertyPageNew } from "./property/PropertyPageNew";
import { StructuredData } from "./StructuredData";

function getPropertyStructuredData({
  categoryLabel,
  homeLabel,
  locale,
  property,
}: {
  categoryLabel: string;
  homeLabel: string;
  locale: Locale;
  property: PropertyContent;
}) {
  const categoryPath =
    property.propertyType === "hotel" ? "/hotels/" : "/service-apartments/";
  const path = getPropertyPath(property);
  const url = localizedAbsoluteUrl(path, locale);
  const webpageId = `${url}#webpage`;
  const lodgingId = `${url}#lodging-business`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@id": webpageId,
        "@type": "WebPage",
        description: property.seo.description || property.summary,
        inLanguage: locale,
        mainEntity: { "@id": lodgingId },
        name: property.seo.title || property.name,
        url,
      },
      {
        "@id": lodgingId,
        "@type": property.propertyType === "hotel" ? "Hotel" : "LodgingBusiness",
        amenityFeature: property.featureGroups.flatMap((group) =>
          group.items.map((item) => ({
            "@type": "LocationFeatureSpecification",
            name: item.label,
            value: true,
          })),
        ),
        brand: {
          "@id": `${siteOrigin}/#organization`,
          "@type": "Organization",
          name: siteName,
        },
        containsPlace:
          property.roomTypes.length > 0
            ? property.roomTypes.map((room) => ({
                "@type": "Accommodation",
                description: room.description,
                image: room.images.map((image) => image.url),
                name: room.name,
              }))
            : undefined,
        description: property.summary,
        image: property.heroImages.map((image) => image.url),
        mainEntityOfPage: { "@id": webpageId },
        name: property.name,
        sameAs: property.googleReviewsUrl || undefined,
        url,
      },
      {
        "@id": `${url}#breadcrumb`,
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            item: localizedAbsoluteUrl("/", locale),
            name: homeLabel,
            position: 1,
          },
          {
            "@type": "ListItem",
            item: localizedAbsoluteUrl(categoryPath, locale),
            name: categoryLabel,
            position: 2,
          },
          {
            "@type": "ListItem",
            item: url,
            name: property.name,
            position: 3,
          },
        ],
      },
    ],
  };
}

export async function getPropertyMetadata(
  locale: Locale,
  slug: string,
  propertyType: PropertyType,
): Promise<Metadata> {
  const data = await getPropertyPageData(locale, slug, propertyType);

  if (!data) {
    return {};
  }
  const { property } = data;

  const description = property.seo.description || property.summary;
  const title = property.seo.title || `${property.name} | Ahuja Residences`;

  return getLocalizedPageMetadata({
    locale,
    metadata: {
      description,
      openGraph: {
        images: property.seo.image ? [{ url: property.seo.image }] : undefined,
        title,
        type: "website",
      },
      title,
    },
    path: getPropertyPath(property),
  });
}

export async function PropertyPage({
  design,
  locale,
  slug,
  propertyType,
}: {
  design: SiteDesign;
  locale: Locale;
  slug: string;
  propertyType: PropertyType;
}) {
  const data = await getPropertyPageData(locale, slug, propertyType);

  if (!data) {
    notFound();
  }
  const { booking, property } = data;
  const supplementaryAlongsideAction = property.floorPlans.length === 0;

  const [messages, t, navigationT, relatedListings] = await Promise.all([
    getMessages({ locale }),
    getTranslations({ locale, namespace: "propertyTemplate" }),
    getTranslations({ locale, namespace: "navigation" }),
    getRelatedPropertyListings(locale, property.relatedProperties),
  ]);
  const categoryLabel = navigationT(
    property.propertyType === "hotel" ? "hotels" : "apartments",
  );
  const usesNewDesign = design === "new";

  return (
    <NextIntlClientProvider
      messages={{
        propertyAction: messages.propertyAction,
        propertyTemplate: messages.propertyTemplate,
        enquiryUi: messages.enquiryUi,
      }}
    >
      <StructuredData
        data={getPropertyStructuredData({
          categoryLabel,
          homeLabel: navigationT("home"),
          locale,
          property,
        })}
      />
      {usesNewDesign ? (
        <PropertyPageNew
          booking={booking}
          reservations={(await getContactContent(locale)).hero}
          categoryLabel={categoryLabel}
          homeLabel={navigationT("home")}
          labels={{
            amenities: t("redesign.amenities"),
            bookingAction: t(booking ? "redesign.bookStay" : "redesign.enquire"),
            callReservations: t("redesign.callReservations"),
            closingHeading: t(booking ? "redesign.checkDatesHeading" : "redesign.enquireHeading", { propertyName: property.name }),
            breadcrumb: t("breadcrumb"),
            faqs: t("faqs"),
            floorPlans: t("floorPlans"),
            googleReviews: t("googleReviewsAlt"),
            googleReviewsLink: t("googleReviewsLink", {
              propertyName: property.name,
            }),
            hotel: t("hotel"),
            location: t("redesign.location"),
            onThisPage: t("onThisPage"),
            overview: t("overview"),
            overviewHeading: t(
              property.propertyType === "hotel"
                ? "redesign.hotelOverview"
                : "redesign.apartmentOverview",
            ),
            roomTypes: t("redesign.rooms"),
            serviceApartment: t("serviceApartment"),
            testimonials: t("testimonials"),
          }}
          property={property}
          relatedListings={relatedListings}
        />
      ) : (
        <main id="main-content">
          <PropertyHero
            images={property.heroImages}
            key={property.slug}
            title={property.name}
          />

          <div className="bg-page px-5 py-10 sm:px-10">
            <div className="mx-auto max-w-[1360px]">
              {property.galleryImages.length > 0 ? (
                <div className="mb-10 overflow-hidden">
                  <PropertyGallery
                    images={property.galleryImages}
                    title={property.name}
                  />
                </div>
              ) : null}

              <div className="flex min-h-[60px] flex-col items-start justify-between gap-5 sm:flex-row sm:items-center sm:gap-8">
                <h1 className="font-display text-brand max-w-5xl text-3xl leading-[1.1] font-bold sm:text-[2.5rem]">
                  {property.name}
                </h1>
                {property.googleReviewsUrl ? (
                  <a
                    aria-label={t("googleReviewsLink", {
                      propertyName: property.name,
                    })}
                    className="block shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                    href={property.googleReviewsUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Image
                      alt={t("googleReviewsAlt")}
                      className="h-auto w-[120px]"
                      height={514}
                      src="https://ahujaresidences.com/wp-content/uploads/2025/04/google-ratings-icon.webp"
                      width={1030}
                    />
                  </a>
                ) : null}
              </div>

              <div className="mt-10 grid gap-12 xl:grid-cols-[minmax(0,2.1fr)_360px] xl:items-start xl:gap-10 xl:pr-10">
                <div>
                  <PropertyDetailContent property={property} />
                  {supplementaryAlongsideAction ? (
                    <PropertySupplementaryContent property={property} />
                  ) : null}
                </div>
                <PropertyActionCard
                  booking={booking}
                  propertyName={property.name}
                  propertyType={property.propertyType}
                />
              </div>
              {!supplementaryAlongsideAction ? (
                <PropertyRelatedProperties listings={relatedListings} />
              ) : null}
              {!supplementaryAlongsideAction ? (
                <PropertySupplementaryContent property={property} />
              ) : null}
              {supplementaryAlongsideAction ? (
                <PropertyRelatedProperties listings={relatedListings} />
              ) : null}
            </div>
          </div>
        </main>
      )}
    </NextIntlClientProvider>
  );
}
