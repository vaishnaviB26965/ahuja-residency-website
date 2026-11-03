import type { CSSProperties, ReactNode } from "react";

export function CenteredIntroSection({
  children,
  eyebrow,
  heights,
  id,
  spacing = "standard",
  title,
}: {
  children: ReactNode;
  eyebrow: string;
  heights: {
    desktop: number;
    mobile: number;
    tablet: number;
  };
  id: string;
  spacing?: "compact" | "standard";
  title?: string;
}) {
  const dimensions = {
    "--centered-intro-desktop-height": `${heights.desktop}px`,
    "--centered-intro-mobile-height": `${heights.mobile}px`,
    "--centered-intro-tablet-height": `${heights.tablet}px`,
  } as CSSProperties;

  return (
    <section
      aria-labelledby={id}
      className="centered-intro flex items-center px-5 text-center nav:px-[50px]"
      style={dimensions}
    >
      <div className="mx-auto max-w-[1340px]">
        <p className="font-display text-brand text-xl leading-tight nav:text-[1.375rem]" id={title ? undefined : id}>
          {eyebrow}
        </p>
        {title ? <h2
          className={`font-display text-brand text-[1.5625rem] leading-none font-normal nav:text-[2.5rem] ${
            spacing === "compact" ? "mt-3" : "mt-4"
          }`}
          id={id}
        >
          {title}
        </h2> : null}
        <div
          className={`centered-intro-copy mx-auto max-w-[1340px] space-y-4 text-base leading-[1.7] text-black ${
            spacing === "compact" ? "mt-3" : "mt-5"
          }`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
