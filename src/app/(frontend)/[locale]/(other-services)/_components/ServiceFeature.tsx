import Image from "next/image";

type FeatureSize =
  | "asset-primary"
  | "asset-secondary"
  | "asset-tertiary"
  | "managed-primary"
  | "managed-secondary";

const sizeClasses: Record<
  FeatureSize,
  { copy: string; image: string; wrapper: string }
> = {
  "asset-primary": {
    copy: "min-h-[400px] nav:min-h-[376px] min-[1366px]:min-h-[396px]",
    image: "h-[219px] nav:h-[356px] min-[1366px]:h-[376px]",
    wrapper:
      "min-h-[719px] pt-[10px] pb-[60px] nav:min-h-[536px] nav:py-20 min-[1366px]:min-h-[496px] min-[1366px]:py-[50px]",
  },
  "asset-secondary": {
    copy: "min-h-[400px] nav:min-h-[407px] min-[1366px]:min-h-[390px]",
    image: "h-[233px] nav:h-[387px] min-[1366px]:h-[370px]",
    wrapper:
      "min-h-[794px] pt-[70px] pb-[60px] nav:min-h-[567px] nav:py-20 min-[1366px]:min-h-[490px] min-[1366px]:py-[50px]",
  },
  "asset-tertiary": {
    copy: "min-h-[371px] nav:min-h-[400px] min-[1366px]:min-h-[390px]",
    image: "h-[233px] nav:h-[380px] min-[1366px]:h-[370px]",
    wrapper:
      "min-h-[764px] pt-[70px] pb-[60px] nav:min-h-[560px] nav:py-20 min-[1366px]:min-h-[490px] min-[1366px]:py-[50px]",
  },
  "managed-primary": {
    copy: "min-h-[409px] nav:min-h-[347px] min-[1366px]:min-h-[357px]",
    image: "h-[197px] nav:h-[320px] min-[1366px]:h-[357px]",
    wrapper:
      "min-h-[766px] pt-[70px] pb-[60px] nav:min-h-[507px] nav:py-20 min-[1366px]:min-h-[457px] min-[1366px]:py-[50px]",
  },
  "managed-secondary": {
    copy: "min-h-[409px] nav:min-h-[400px] min-[1366px]:min-h-[420px]",
    image: "h-[233px] nav:h-[380px] min-[1366px]:h-[400px]",
    wrapper:
      "min-h-[802px] pt-[70px] pb-[60px] nav:min-h-[560px] nav:py-20 min-[1366px]:min-h-[520px] min-[1366px]:py-[50px]",
  },
};

export function ServiceFeature({
  background,
  image,
  imageAlt,
  overline,
  paragraphs = [],
  points = [],
  reverse = false,
  size,
  title,
}: {
  background: "blue" | "green";
  image: string;
  imageAlt: string;
  overline?: string;
  paragraphs?: readonly string[];
  points?: readonly string[];
  reverse?: boolean;
  size: FeatureSize;
  title: string;
}) {
  const classes = sizeClasses[size];

  return (
    <section
      className={`service-feature ${background === "green" ? "bg-[#e3e7af]" : "bg-[#bbd5e9]"}`}
    >
      <div
        className={`content-scroll-reveal mx-auto grid max-w-[1440px] gap-[30px] px-5 sm:px-10 nav:grid-cols-2 nav:gap-5 ${classes.wrapper}`}
      >
        <div
          className={`relative self-center nav:m-[10px] ${classes.image} ${
            reverse ? "nav:order-2" : ""
          }`}
        >
          <Image
            alt={imageAlt}
            className="object-cover"
            fill
            sizes="(min-width: 960px) 50vw, calc(100vw - 40px)"
            src={image}
          />
        </div>
        <div
          className={`flex flex-col justify-center nav:p-[10px] ${classes.copy} ${
            reverse ? "nav:order-1" : ""
          }`}
        >
          {overline ? (
            <p className="text-brand text-xs uppercase">{overline}</p>
          ) : null}
          <h2 className="font-display text-brand mt-[10px] text-[29.6912px] leading-[1.1] font-normal nav:text-[26.24px] nav:leading-[1.2]">
            {title}
          </h2>
          {paragraphs.length ? (
            <div className="mt-5 space-y-5 text-base leading-[1.7] text-[#333]">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          {points.length ? (
            <ul className="mt-5 space-y-3 text-base leading-[1.7] text-[#333]">
              {points.map((point) => (
                <li className="flex gap-3" key={point}>
                  <span aria-hidden="true" className="text-brand mt-[0.15rem]">
                    –
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
