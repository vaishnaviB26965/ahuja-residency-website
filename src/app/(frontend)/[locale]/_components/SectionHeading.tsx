export function SectionHeading({
  align = "center",
  id,
  marker = true,
  overline,
  title,
}: {
  align?: "center" | "left";
  id: string;
  marker?: boolean;
  overline?: string;
  title: string;
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {overline ? (
        <p
          className={`section-heading-overline text-brand text-xs uppercase ${
            marker
              ? "before:mr-2 before:inline-block before:h-2 before:w-2 before:rounded-full before:bg-[#dce1e3]"
              : ""
          }`}
        >
          {overline}
        </p>
      ) : null}
      <h2
        className="section-heading-title font-display text-brand mt-3 text-[1.625rem] leading-[1.22] font-normal capitalize sm:text-4xl"
        id={id}
      >
        {title}
      </h2>
    </div>
  );
}
