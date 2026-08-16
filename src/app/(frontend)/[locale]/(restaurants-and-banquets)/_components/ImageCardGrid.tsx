import Image from "next/image";
import { Link } from "@/i18n/navigation";

type ImageCard = {
  alt: string;
  href: string;
  image: string;
  title: string;
};

export function ImageCardGrid({
  cards,
  id,
  title,
}: {
  cards: readonly ImageCard[];
  id: string;
  title: string;
}) {
  return (
    <section aria-labelledby={id} className="px-5 py-[50px] sm:px-8">
      <div className="mx-auto max-w-[1320px]">
        <h2
          className="font-display text-brand text-center text-[1.875rem] leading-none font-normal sm:text-[2.1875rem]"
          id={id}
        >
          {title}
        </h2>
        <div className="content-scroll-reveal mt-10 grid gap-5 md:grid-cols-3">
          {cards.map((card) => (
            <Link
              className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href={card.href}
              key={card.title}
            >
              <div className="relative aspect-[1.48/1] overflow-hidden">
                <Image
                  alt={card.alt}
                  className="object-cover"
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  src={card.image}
                />
              </div>
              <div className="pt-6">
                <h3 className="font-display text-brand text-[1.64rem] leading-[1.2] font-normal">
                  {card.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
