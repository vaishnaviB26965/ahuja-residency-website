import type { Field, GlobalConfig } from "payload";

import {
  authenticated,
  requireAdministratorToPublishGlobal,
  requireAdministratorToRestoreGlobalVersion,
  updateDraftsOrManagePublishedContent,
} from "@/cms/access";
import { getPreviewUrl } from "@/cms/preview-url";
import { revalidateHomepage } from "@/collections/hooks/revalidateHomepage";
import { requireEditorTranslations } from "@/collections/hooks/requireEditorTranslations";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";

function text(name: string, label: string, type: "text" | "textarea" = "text"): Field {
  return type === "textarea"
    ? { name, label, type: "textarea", localized: true, required: true }
    : { name, label, type: "text", localized: true, required: true };
}

function image(name = "image", label = "Image"): Field {
  return { name, label, type: "upload", relationTo: "media", required: true, filterOptions: { mimeType: { contains: "image/" } } };
}

function section(name: string, label: string, fields: Field[]): Field {
  return { name, label, type: "group", fields };
}

const titleAndDescription = () => [text("title", "Heading"), text("description", "Description", "textarea")];

export const Homepage: GlobalConfig = {
  slug: "homepage",
  label: "Homepage (new design)",
  access: {
    read: authenticated,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    group: "Pages",
    description: "Text and images for the homepage at /?design=new. Choose a language, save a draft, preview it, then publish. Images and card order are shared by both languages. Property cards come from Properties; questions and answers come from Pages → FAQs. The current-design comparison remains separate.",
    preview: (_doc, { locale }) => getPreviewUrl(`${localizedPath("/", locale as Locale)}?design=new`),
  },
  fields: [{
    type: "tabs",
    tabs: [
      { label: "Banner", fields: [section("hero", "Homepage banner", [
        { name: "slides", label: "Slides", type: "array", required: true, minRows: 1, maxRows: 5, fields: [...titleAndDescription(), image()] },
        text("pauseSlideshow", "Pause button accessible label"),
        text("playSlideshow", "Play button accessible label"),
      ])] },
      { label: "Introduction & press", fields: [section("story", "Introduction and press", [
        ...titleAndDescription(),
        text("moreAboutUs", "About us link label"),
        { name: "statistics", label: "Statistics", type: "array", maxRows: 4, fields: [text("value", "Value"), text("label", "Label")] },
        text("featuredTitle", "Press heading"),
        { name: "press", label: "Press quotes", type: "array", maxRows: 8, fields: [text("name", "Publication"), text("quote", "Quote", "textarea"), image("image", "Publication logo")] },
      ])] },
      { label: "Stay types", fields: [section("stayTypes", "Stay types", [
        text("title", "Section heading"),
        { name: "items", label: "Stay types", type: "array", required: true, minRows: 2, maxRows: 2, fields: [
          { name: "href", label: "Destination", type: "select", required: true, options: [{ label: "Hotels", value: "/hotels/" }, { label: "Serviced apartments", value: "/service-apartments/" }] },
          text("eyebrow", "Overline"), ...titleAndDescription(), text("linkLabel", "Link label"), image(), text("imageAlt", "Image description"),
        ] },
      ])] },
      { label: "Managed housing", fields: [section("managedHousing", "Managed housing", [
        ...titleAndDescription(), image(), text("imageAlt", "Image description"),
        { name: "items", label: "Benefits", type: "array", maxRows: 6, fields: titleAndDescription() },
        text("linkLabel", "Link label"),
      ])] },
      { label: "Properties", fields: [section("properties", "Property section labels", [
        text("title", "Heading"), text("viewAll", "All stays link label"), text("viewProperty", "Property link label"),
        text("hotelLabel", "Hotel label"), text("apartmentLabel", "Apartment label"),
        text("previous", "Previous button accessible label"), text("next", "Next button accessible label"), text("carouselLabel", "Carousel accessible label"),
      ])] },
      { label: "What to expect", fields: [section("expectations", "What to expect", [
        text("title", "Section heading"),
        { name: "items", label: "Benefits", type: "array", maxRows: 6, fields: titleAndDescription() },
      ])] },
      { label: "Guest reviews", fields: [section("testimonials", "Guest reviews", [
        ...titleAndDescription(), text("ratingLabel", "Rating accessible label"),
        { name: "items", label: "Approved review excerpts", type: "array", maxRows: 8, admin: { description: "Use approved, accurately attributed reviews only. Preserve the source and rating." }, fields: [text("quote", "Quote", "textarea"), text("property", "Property"), text("source", "Source")] },
      ])] },
      { label: "Dining & events", fields: [section("journeys", "Dining and events", [
        text("ariaLabel", "Section accessible label"),
        { name: "items", label: "Cards", type: "array", required: true, minRows: 2, maxRows: 2, fields: [
          { name: "href", label: "Destination", type: "select", required: true, options: [{ label: "Dining", value: "/food-beverages/" }, { label: "Events", value: "/restaurants-banquet/" }] },
          ...titleAndDescription(), text("linkLabel", "Link label"), image(), text("imageAlt", "Image description"),
        ] },
      ])] },
      { label: "FAQs & contact", fields: [section("faqs", "FAQ section labels and contact", [
        text("title", "Heading"), text("viewAll", "All questions link label"), text("contactLabel", "Contact link label"),
        text("phoneDisplay", "Displayed phone number"),
        { name: "phoneNumber", label: "Telephone link", type: "text", required: true, validate: (value: string | null | undefined) => !value || /^\+?[0-9 ()-]{7,25}$/.test(value) || "Use a valid telephone number." },
      ])] },
    ],
  }],
  hooks: {
    afterChange: [requireEditorTranslations, revalidateHomepage],
    beforeChange: [requireAdministratorToPublishGlobal],
    beforeOperation: [requireAdministratorToRestoreGlobalVersion],
  },
  versions: { drafts: true, max: 20 },
};
