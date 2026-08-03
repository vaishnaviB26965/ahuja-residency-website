import Image from "next/image";

export function PageHero({
  heightClassName = "h-44 nav:h-[323px]",
  image,
  overlayClassName = "bg-black/35",
  title,
  titleClassName = "text-[1.875rem] leading-[1.2] sm:text-[2.5rem]",
  titleOffsetClassName = "-translate-y-2",
  unoptimized = false,
}: {
  heightClassName?: string;
  image?: string;
  overlayClassName?: string | null;
  title: string;
  titleClassName?: string;
  titleOffsetClassName?: string;
  unoptimized?: boolean;
}) {
  return (
    <section
      className={`relative flex ${heightClassName} items-center justify-center overflow-hidden bg-linear-to-b from-[#174b7c] to-[#222]`}
    >
      {image ? (
        <>
          <Image
            alt=""
            aria-hidden="true"
            className="object-cover"
            fill
            priority
            sizes="100vw"
            src={image}
            unoptimized={unoptimized}
          />
          {overlayClassName ? (
            <div
              aria-hidden="true"
              className={`absolute inset-0 ${overlayClassName}`}
            />
          ) : null}
        </>
      ) : null}
      <h1
        className={`font-display relative px-5 text-center font-normal text-white ${titleOffsetClassName} ${titleClassName}`}
      >
        {title}
      </h1>
    </section>
  );
}
