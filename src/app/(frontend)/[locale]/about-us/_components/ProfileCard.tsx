import Image from "next/image";
import type { ReactNode } from "react";
import type { PublicTeamMember } from "@/cms/team-data";

export type Profile = Pick<PublicTeamMember, "portrait" | "name" | "role">;

export function ProfileCard({
  actions,
  imageSizes = "(min-width: 1200px) 260px, (min-width: 1024px) 21vw, (min-width: 640px) 45vw, calc(100vw - 40px)",
  profile,
}: {
  actions?: ReactNode;
  imageSizes?: string;
  profile: Profile;
}) {
  return (
    <article className="content-scroll-reveal group [contain-intrinsic-block-size:auto_480px] [content-visibility:auto]">
      {profile.portrait ? <div className="relative aspect-square overflow-hidden bg-[#eef0ec]">
        <Image
          alt={profile.name}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
          fill
          sizes={imageSizes}
          src={profile.portrait.url}
          style={profile.portrait.focalX !== undefined && profile.portrait.focalY !== undefined ? { objectPosition: `${profile.portrait.focalX}% ${profile.portrait.focalY}%` } : undefined}
        />
      </div> : null}
      <div className="pt-4">
        <p className="text-base leading-6 text-[#4cbcdc]">{profile.role}</p>
        <h3 className="font-display text-brand mt-1 text-2xl leading-[1.2] font-normal">
          {profile.name}
        </h3>
        {actions ? <div className="mt-5 flex items-center gap-4">{actions}</div> : null}
      </div>
    </article>
  );
}

export function LinkedInLink({
  href,
  label,
  name,
}: {
  href: string;
  label: string;
  name: string;
}) {
  return (
    <a
      aria-label={`${name}: ${label}`}
      className="border-brand text-brand hover:bg-brand inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24">
        <path
          d="M6.5 8.5V18M6.5 5.5v.1M10.5 18v-5.3c0-2.8 4.7-3.1 4.7.2V18M10.5 9v9"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </a>
  );
}
