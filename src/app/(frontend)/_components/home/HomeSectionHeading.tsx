export const homePrimaryLinkClassName =
  "bg-brand inline-flex min-h-12 items-center justify-center rounded-full px-10 text-sm uppercase text-white transition-colors hover:bg-[#2e5f8f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function HomeSectionHeading({
  align = "center",
  id,
  overline,
  title,
}: {
  align?: "center" | "left";
  id: string;
  overline?: string;
  title: string;
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {overline ? (
        <p className="text-brand text-xs uppercase before:mr-2 before:inline-block before:h-2 before:w-2 before:rounded-full before:bg-[#dce1e3]">
          {overline}
        </p>
      ) : null}
      <h2
        className="font-display text-brand mt-3 text-[1.625rem] leading-[1.22] font-normal capitalize sm:text-4xl"
        id={id}
      >
        {title}
      </h2>
    </div>
  );
}
