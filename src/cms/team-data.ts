import type { TeamMember } from "../payload-types.ts";
import { mapCmsMedia, type PublicImage } from "./media-data.ts";

export type PublicTeamMember = {
  id: number;
  name: string;
  role: string;
  portrait?: PublicImage;
  biography: string;
  fullBiography: NonNullable<TeamMember["fullBiography"]>;
  linkedin?: string;
  section: TeamMember["section"];
  showOnPartner: boolean;
};

export function isTeamLinkedInUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      ["linkedin.com", "www.linkedin.com"].includes(url.hostname) &&
      !url.username && !url.password && !url.port && /^\/in\/[^/]+\/?$/.test(url.pathname);
  } catch {
    return false;
  }
}

export function mapCmsTeamMember(document: TeamMember): PublicTeamMember | undefined {
  // A newly published English profile need not invent a Japanese translation.
  if (!document.name?.trim() || !document.role?.trim()) return undefined;
  const linkedin = document.linkedin?.trim();
  return {
    id: document.id,
    name: document.name.trim(),
    role: document.role.trim(),
    ...(document.portrait ? { portrait: mapCmsMedia(document.portrait, `${document.name} portrait`) } : {}),
    biography: document.biography?.trim() ?? "",
    fullBiography: (document.fullBiography ?? []).flatMap<NonNullable<TeamMember["fullBiography"]>[number]>((block) => {
      if (block.blockType === "paragraph") return block.text?.trim() ? [block] : [];
      const items = (block.items ?? []).filter((item) => item.text?.trim());
      return items.length ? [{ ...block, items }] : [];
    }),
    ...(linkedin && isTeamLinkedInUrl(linkedin) ? { linkedin } : {}),
    section: document.section,
    showOnPartner: document.showOnPartner === true,
  };
}
