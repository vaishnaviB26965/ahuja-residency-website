import { PageHero } from "../../_components/PageHero";

export function ServiceHero({
  largeTitle = false,
  title,
  image,
}: {
  largeTitle?: boolean;
  title: string;
  image: string;
}) {
  return (
    <PageHero
      heightClassName="h-[300px] sm:h-[400px]"
      image={image}
      overlayClassName={null}
      title={title}
      titleClassName={
        largeTitle ? "text-[35px] leading-none sm:text-[50px]" : "text-[30px] leading-none"
      }
      titleOffsetClassName=""
    />
  );
}
