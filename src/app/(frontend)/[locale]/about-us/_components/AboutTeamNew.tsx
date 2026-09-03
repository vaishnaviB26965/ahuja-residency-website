import Image from "next/image";
import type { AboutContent } from "@/content/about";

export function AboutTeamNew({ content }: { content: AboutContent }) {
  return (
    <>
      <section className="about-new-team" id="our_team">
        <header>
          <h2>{content.directors.title}</h2>
        </header>
        <div className="about-new-board-grid">
          {content.directors.items.map((director) => (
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
                <details>
                  <summary>{content.directors.knowMore}</summary>
                  <div className="about-new-biography">
                    {director.biographyBeforeList.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {director.biographyList.length > 0 ? (
                      <ul>
                        {director.biographyList.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    {director.biographyAfterList.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </details>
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
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="about-new-leadership-title"
        className="about-new-leadership"
      >
        <h2 id="about-new-leadership-title">{content.team.title}</h2>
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
