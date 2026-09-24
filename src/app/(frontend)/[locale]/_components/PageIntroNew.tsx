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
    <section className="design-page-intro">
      <div className="mx-auto max-w-[46rem]">
        {eyebrow ? (
          <p className="design-label mb-3 text-muted">
            {eyebrow}
          </p>
        ) : null}
        <h1>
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
