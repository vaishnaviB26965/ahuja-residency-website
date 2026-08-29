import type { SiteSetting } from "../payload-types.ts";
import { mapCmsMedia, type PublicImage } from "./media-data.ts";

export type PublicContactCta = {
  backgroundImage: PublicImage;
  contactLabel: string;
  description: string;
  expertLabel: string;
  image: PublicImage;
  overline: string;
  phoneDisplay: string;
  phoneNumber: string;
  title: string;
};

export function mapCmsContactCta(settings: SiteSetting): PublicContactCta {
  const value = settings.contactCta;
  if (
    !value?.overline?.trim() ||
    !value.title?.trim() ||
    !value.description?.trim() ||
    !value.contactLabel?.trim() ||
    !value.expertLabel?.trim() ||
    !value.phoneNumber?.trim() ||
    !value.phoneDisplay?.trim() ||
    !value.backgroundImage ||
    !value.image
  ) {
    throw new Error("Shared contact call to action is incomplete");
  }

  return {
    backgroundImage: mapCmsMedia(value.backgroundImage, "Contact background"),
    contactLabel: value.contactLabel.trim(),
    description: value.description.trim(),
    expertLabel: value.expertLabel.trim(),
    image: mapCmsMedia(value.image, "Contact image"),
    overline: value.overline.trim(),
    phoneDisplay: value.phoneDisplay.trim(),
    phoneNumber: value.phoneNumber.trim(),
    title: value.title.trim(),
  };
}
