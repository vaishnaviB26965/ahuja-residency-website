import { PageHero } from "../../_components/PageHero";

export function ServiceHero({
  largeTitle = false,
  title,
}: {
  largeTitle?: boolean;
  title: string;
}) {
  return (
    <PageHero
      heightClassName="h-[300px] sm:h-[400px]"
      image="https://ahujaresidences.com/wp-content/uploads/2025/01/3-2.png"
      overlayClassName={null}
      title={title}
      titleClassName={
        largeTitle ? "text-[35px] leading-none sm:text-[50px]" : "text-[30px] leading-none"
      }
      titleOffsetClassName=""
    />
  );
}
