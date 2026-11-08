import { getContactContent } from "@/content/contact";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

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
import { getRelatedPropertyListings } from "../_data/propertyListings";
import { getPropertyPageData } from "../_data/propertyPageData";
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
        "@type":
          property.propertyType === "hotel" ? "Hotel" : "LodgingBusiness",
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
  locale,
  slug,
  propertyType,
}: {
  locale: Locale;
  slug: string;
  propertyType: PropertyType;
}) {
  const data = await getPropertyPageData(locale, slug, propertyType);

  if (!data) {
    notFound();
  }
  const { booking, property } = data;

  const [messages, t, navigationT, relatedListings] = await Promise.all([
    getMessages({ locale }),
    getTranslations({ locale, namespace: "propertyTemplate" }),
    getTranslations({ locale, namespace: "navigation" }),
    getRelatedPropertyListings(locale, property.relatedProperties),
  ]);
  const categoryLabel = navigationT(
    property.propertyType === "hotel" ? "hotels" : "apartments",
  );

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
      <PropertyPageNew
        booking={booking}
        reservations={(await getContactContent(locale)).hero}
        categoryLabel={categoryLabel}
        homeLabel={navigationT("home")}
        labels={{
          amenities: t("redesign.amenities"),
          bookingAction: t(booking ? "redesign.bookStay" : "redesign.enquire"),
          callReservations: t("redesign.callReservations"),
          closingHeading: t(
            booking ? "redesign.checkDatesHeading" : "redesign.enquireHeading",
            { propertyName: property.name },
          ),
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
    </NextIntlClientProvider>
  );
}
