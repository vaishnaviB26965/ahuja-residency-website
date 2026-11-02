import type { AboutContent } from "@/content/about";
import type { PublicTeamMember } from "@/cms/team-data";
import { AboutSectionHeading } from "./AboutSectionHeading";
import { LinkedInLink, ProfileCard } from "./ProfileCard";

export function AboutTeam({
  content,
  members,
}: {
  content: AboutContent["team"];
  members: PublicTeamMember[];
}) {
  if (!members.length) return null;
  return (
    <section
      aria-labelledby="about-team-title"
      className="px-5 pt-[40px] pb-[120px] sm:px-8"
    >
      <AboutSectionHeading id="about-team-title" title={content.title} />

      <div className="mx-auto mt-[70px] grid max-w-[1160px] gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {members.map((member) => (
          <ProfileCard
            actions={
              member.linkedin ? (
                <LinkedInLink
                  href={member.linkedin}
                  label={content.linkedinLabel}
                  name={member.name}
                />
              ) : undefined
            }
            key={member.id}
            profile={member}
          />
        ))}
      </div>
    </section>
  );
}
