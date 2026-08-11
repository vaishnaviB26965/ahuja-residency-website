export function FactsGrid({
  facts,
  id,
  title,
}: {
  facts: readonly (readonly [title: string, description: string])[];
  id: string;
  title: string;
}) {
  return (
    <section
      aria-label={title}
      className="h-[1016px] bg-page px-5 pt-[70px] sm:h-[842px] sm:px-10 nav:h-[459px] nav:px-[60px] nav:pt-[91px]"
      id={id}
    >
      <div className="content-scroll-reveal mx-auto grid max-w-[1320px] nav:grid-cols-3 nav:gap-5">
        {facts.map(([factTitle, description]) => (
          <article
            className="h-[251px] bg-panel-sage-soft px-[50px] py-12 first:h-[326px] last:h-[289px] nav:h-[289px] nav:py-[50px]"
            key={factTitle}
          >
            <h3 className="font-display text-brand text-2xl font-normal">
              {factTitle}
            </h3>
            <p className="mt-4 text-base leading-[1.7] text-black">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
