import { PageHero } from "../../_components/PageHero";

type HeroStyle =
  | "banquet"
  | "dining"
  | "food"
  | "landing"
  | "location"
  | "meeting";

const heroClasses: Record<HeroStyle, { section: string; title: string }> = {
  banquet: {
    section: "h-[400px]",
    title: "text-[2.8125rem] leading-none",
  },
  dining: {
    section: "h-[320px] lg:h-[400px]",
    title: "text-[1.875rem] leading-none lg:text-[3.125rem]",
  },
  food: {
    section: "h-[400px]",
    title: "text-[2.5rem] leading-none lg:text-[3.125rem]",
  },
  landing: {
    section: "h-[400px]",
    title: "text-[1.875rem] leading-none",
  },
  location: {
    section: "h-[400px]",
    title: "text-[2.8125rem] leading-[1.08] nav:text-[3.125rem]",
  },
  meeting: {
    section: "h-[350px] lg:h-[400px]",
    title: "text-[2.8125rem] leading-none",
  },
};

export function VenuePageHero({
  image,
  style,
  title,
}: {
  image: string;
  style: HeroStyle;
  title: string;
}) {
  return (
    <PageHero
      heightClassName={heroClasses[style].section}
      image={image}
      overlayClassName={style === "location" ? "bg-black/20" : null}
      title={title}
      titleClassName={`max-w-5xl [text-shadow:0_2px_12px_rgb(0_0_0/45%)] ${heroClasses[style].title}`}
      titleOffsetClassName=""
    />
  );
}
