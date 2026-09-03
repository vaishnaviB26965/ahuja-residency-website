export function PageIntroNew({
  description,
  eyebrow,
  title,
}: {
  description?: string;
  eyebrow?: string;
  title: string;
}) {
  return (
    <section className="border-b border-rule bg-page px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(1.875rem,3.2vw,2.875rem)] text-center">
      <div className="mx-auto max-w-[46rem]">
        {eyebrow ? (
          <p className="mb-3 text-[0.6875rem] leading-none font-semibold tracking-[0.16em] text-muted uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-[clamp(1.875rem,3.6vw,2.875rem)] leading-[1.08] font-light tracking-[-0.015em] text-balance text-ink">
          {title}
        </h1>
        {description ? (
          <p className="mx-auto mt-4 max-w-[40rem] text-[clamp(0.96875rem,1.35vw,1.0625rem)] leading-[1.8] text-pretty text-[#3c4753]">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
