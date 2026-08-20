export function AboutSectionHeading({
  id,
  overline,
  title,
}: {
  id: string;
  overline?: string;
  title: string;
}) {
  return (
    <div className="text-center">
      {overline ? (
        <p className="text-brand text-xs uppercase before:mr-2 before:inline-block before:h-2 before:w-2 before:rounded-full before:bg-[#dce1e3]">
          {overline}
        </p>
      ) : null}
      <h2
        className="font-display text-brand mt-4 text-[1.8rem] leading-[1.2] font-normal sm:text-[2.4rem]"
        id={id}
      >
        {title}
      </h2>
    </div>
  );
}
