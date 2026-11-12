import Image from "next/image";
import { DirectorBiographyNew } from "./DirectorBiographyNew";
import type { AboutContent } from "@/content/about";
import type { PublicTeamMember } from "@/cms/team-data";

export function AboutTeamNew({ content, members }: { content: AboutContent; members: PublicTeamMember[] }) {
  const directors = members.filter((member) => member.section === "board");
  const leadership = members.filter((member) => member.section === "leadership");
  return (
    <>
      <section className="about-new-team" id="our_team">
        <header>
          <h1>{content.redesign.teamTitle}</h1>
          <p>{content.redesign.teamIntroduction}</p>
        </header>
        {directors.length > 0 ? <h2 className="about-new-board-title">{content.redesign.boardTitle}</h2> : null}
        <div className="about-new-board-grid">
          {directors.map((director) => (
            <article key={director.id}>
              {director.portrait ? <div className="about-new-board-image">
                <Image
                  alt={director.name}
                  fill
                  sizes="(max-width: 36rem) 100vw, (max-width: 68.75rem) 50vw, 33vw"
                  src={director.portrait.url}
                  style={director.portrait.focalX !== undefined && director.portrait.focalY !== undefined ? { objectPosition: `${director.portrait.focalX}% ${director.portrait.focalY}%` } : undefined}
                />
              </div> : null}
              <div className="about-new-board-copy">
                <p className="about-new-role">{director.role}</p>
                <h3>{director.name}</h3>
                <DirectorBiographyNew
                  biography={director.biography}
                  name={director.name}
                  moreLabel={content.directors.knowMore}
                  lessLabel={content.redesign.lessLabel}
                >
                  {director.linkedin ? (
                    <a
                      aria-label={`${director.name}: ${content.directors.linkedinLabel}`}
                      className="about-new-linkedin"
                      href={director.linkedin}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {content.redesign.linkedinLabel}
                    </a>
                  ) : null}
                </DirectorBiographyNew>
              </div>
            </article>
          ))}
        </div>
      </section>

      {leadership.length > 0 ? <section
        aria-labelledby="about-new-leadership-title"
        className="about-new-leadership"
      >
        <h2 id="about-new-leadership-title">{content.redesign.leadershipTitle}</h2>
        <p>{content.redesign.leadershipDescription}</p>
        <div className="about-new-leadership-grid">
          {leadership.map((member) => (
            <article key={member.id}>
              {member.portrait ? <div className="about-new-leadership-image">
                <Image
                  alt={member.name}
                  fill
                  sizes="(max-width: 30rem) 100vw, (max-width: 48.75rem) 50vw, (max-width: 68.75rem) 33vw, 25vw"
                  src={member.portrait.url}
                  style={member.portrait.focalX !== undefined && member.portrait.focalY !== undefined ? { objectPosition: `${member.portrait.focalX}% ${member.portrait.focalY}%` } : undefined}
                />
              </div> : null}
              <h3>{member.name}</h3>
              <p>{member.role}</p>
              {member.linkedin ? (
                <a
                  aria-label={`${member.name}: ${content.team.linkedinLabel}`}
                  href={member.linkedin}
                  rel="noreferrer"
                  target="_blank"
                >
                  {content.redesign.linkedinLabel}
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section> : null}
    </>
  );
}
