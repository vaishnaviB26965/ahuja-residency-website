export function FactsGrid({
  facts,
  id,
  title,
}: {
  facts: readonly { description: string; title: string }[];
  id: string;
  title: string;
}) {
  return (
    <section
      aria-label={title}
      className="facts-grid min-h-[1016px] bg-page px-5 pt-[70px] sm:min-h-[842px] sm:px-10 nav:min-h-[459px] nav:px-[60px] nav:pt-[91px]"
      id={id}
    >
      <div className="content-scroll-reveal mx-auto grid max-w-[1320px] nav:grid-cols-3 nav:gap-5">
        {facts.map((fact) => (
          <article
            className="min-h-[251px] bg-panel-sage-soft px-[50px] py-12 first:min-h-[326px] last:min-h-[289px] nav:min-h-[289px] nav:py-[50px]"
            key={fact.title}
          >
            <h3 className="font-display text-brand text-2xl font-normal">
              {fact.title}
            </h3>
            <p className="mt-4 text-base leading-[1.7] text-black">
              {fact.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
