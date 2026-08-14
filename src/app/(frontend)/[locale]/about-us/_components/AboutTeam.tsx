import type { AboutContent } from "@/content/about";
import { AboutSectionHeading } from "./AboutSectionHeading";
import { LinkedInLink, ProfileCard } from "./ProfileCard";

export function AboutTeam({
  content,
}: {
  content: AboutContent["team"];
}) {
  return (
    <section
      aria-labelledby="about-team-title"
      className="px-5 pt-[40px] pb-[120px] sm:px-8"
    >
      <AboutSectionHeading id="about-team-title" title={content.title} />

      <div className="mx-auto mt-[70px] grid max-w-[1160px] gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {content.items.map((member) => (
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
            key={member.name}
            profile={member}
          />
        ))}
      </div>
    </section>
  );
}
