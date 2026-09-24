import Image from "next/image";
import { DirectorBiographyNew } from "./DirectorBiographyNew";
import type { AboutContent } from "@/content/about";

export function AboutTeamNew({ content }: { content: AboutContent }) {
  const directors = content.directors.items;
  return (
    <>
      <section className="about-new-team" id="our_team">
        <header>
          <h1>{content.redesign.teamTitle}</h1>
          <p>{content.redesign.teamIntroduction}</p>
        </header>
        <h2 className="about-new-board-title">{content.redesign.boardTitle}</h2>
        <div className="about-new-board-grid">
          {directors.map((director) => (
            <article key={director.id}>
              <div className="about-new-board-image">
                <Image
                  alt={director.name}
                  fill
                  sizes="(min-width: 64rem) 31vw, (min-width: 42rem) 48vw, 100vw"
                  src={director.image}
                />
              </div>
              <div className="about-new-board-copy">
                <p className="about-new-role">{director.role}</p>
                <h3>{director.name}</h3>
                <DirectorBiographyNew
                  biography={content.redesign.directorBiographies[director.id as keyof typeof content.redesign.directorBiographies]}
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
                      {content.directors.linkedinLabel}
                    </a>
                  ) : null}
                </DirectorBiographyNew>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="about-new-leadership-title"
        className="about-new-leadership"
      >
        <h2 id="about-new-leadership-title">{content.redesign.leadershipTitle}</h2>
        <p>{content.redesign.leadershipDescription}</p>
        <div className="about-new-leadership-grid">
          {content.team.items.map((member) => (
            <article key={member.name}>
              <div className="about-new-leadership-image">
                <Image
                  alt={member.name}
                  fill
                  sizes="(min-width: 64rem) 23vw, (min-width: 42rem) 31vw, 48vw"
                  src={member.image}
                />
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
              {member.linkedin ? (
                <a
                  aria-label={`${member.name}: ${content.team.linkedinLabel}`}
                  href={member.linkedin}
                  rel="noreferrer"
                  target="_blank"
                >
                  {content.team.linkedinLabel}
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
