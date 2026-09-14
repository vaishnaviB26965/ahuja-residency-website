import Image from "next/image";
import type { AboutContent } from "@/content/about";
import { AboutSectionHeading } from "./AboutSectionHeading";
import { DirectorDialogTrigger } from "./DirectorDialogTrigger";
import { LinkedInLink, ProfileCard } from "./ProfileCard";

type Director = AboutContent["directors"]["items"][number];

export function AboutDirectors({
  content,
}: {
  content: AboutContent["directors"];
}) {
  return (
    <section
      aria-labelledby="about-directors-title"
      className="scroll-mt-[110px] px-5 pt-[90px] pb-[110px] sm:px-8"
      id="our_team"
    >
      <AboutSectionHeading id="about-directors-title" title={content.title} />

      <div className="mx-auto mt-[70px] grid max-w-[1160px] gap-x-5 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {content.items.map((director) => (
          <ProfileCard
            actions={
              <>
                <DirectorDialogTrigger
                  dialogId={`director-${director.id}`}
                  label={content.knowMore}
                  name={director.name}
                />
                {director.linkedin ? (
                  <LinkedInLink
                    href={director.linkedin}
                    label={content.linkedinLabel}
                    name={director.name}
                  />
                ) : null}
              </>
            }
            imageSizes="(min-width: 1200px) 373px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 40px)"
            key={director.id}
            profile={director}
          />
        ))}
      </div>

      {content.items.map((director) => (
        <DirectorDialog
          closeLabel={content.closeProfile}
          director={director}
          key={director.id}
        />
      ))}
    </section>
  );
}

export function DirectorDialog({
  closeLabel,
  director,
}: {
  closeLabel: string;
  director: Director;
}) {
  const dialogId = `director-${director.id}`;
  const titleId = `${dialogId}-title`;

  return (
    <dialog
      aria-labelledby={titleId}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[960px] overflow-y-auto bg-white p-0 text-black shadow-2xl backdrop:bg-black/65"
      id={dialogId}
    >
      <form className="sticky top-0 z-20 flex h-0 justify-end" method="dialog">
        <button
          aria-label={closeLabel}
          className="text-brand mt-4 mr-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white shadow-md hover:bg-[#f3f4ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          type="submit"
        >
          <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 20 20">
            <path
              d="m4 4 12 12M16 4 4 16"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
            />
          </svg>
        </button>
      </form>
      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[280px_1fr] md:gap-10">
        <div className="relative aspect-square overflow-hidden md:mt-1">
          <Image
            alt={director.name}
            className="object-cover"
            fill
            sizes="(min-width: 768px) 280px, calc(100vw - 80px)"
            src={director.image}
          />
        </div>
        <div className="pr-0 md:pr-6">
          <h2
            className="font-display text-brand pr-12 text-[1.8rem] leading-tight font-normal sm:text-[2rem]"
            id={titleId}
          >
            {director.name}
          </h2>
          <p className="text-brand mt-2 text-lg font-semibold">{director.role}</p>
          <div className="mt-6 space-y-4 text-[0.95rem] leading-[1.65] text-[#444]">
            {director.biographyBeforeList.map((paragraph, index) => (
              <p key={`before-${index}`}>{paragraph}</p>
            ))}
            {director.biographyList.length > 0 ? (
              <ul className="list-disc space-y-1 pl-5">
                {director.biographyList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {director.biographyAfterList.map((paragraph, index) => (
              <p key={`after-${index}`}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </dialog>
  );
}
