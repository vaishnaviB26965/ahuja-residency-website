import type { Metadata } from "next";
import Image from "next/image";
import { getTestimonialsContent } from "@/content/testimonials";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ContactCta } from "../_components/ContactCta";
import { PageHero } from "../_components/PageHero";
import { SectionHeading } from "../_components/SectionHeading";

type TestimonialsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: TestimonialsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: getTestimonialsContent(locale).metadata,
    path: "/testimonials/",
  });
}

export default async function TestimonialsPage({
  params,
}: TestimonialsPageProps) {
  const { locale } = await params;
  const content = getTestimonialsContent(locale);

  return (
    <main id="main-content">
      <PageHero
        heightClassName="h-[310px] nav:h-[400px]"
        image="https://ahujaresidences.com/wp-content/uploads/2025/02/testimonial-banner.jpg"
        overlayClassName="bg-black/10"
        title={content.hero.title}
        titleClassName="text-[3.125rem] leading-none"
      />
      <section aria-labelledby="testimonials-title" className="px-5 py-[15px] sm:px-8 lg:px-[50px] lg:py-[60px]">
        <div className="mx-auto grid max-w-[1340px] gap-5 lg:grid-cols-[2fr_1fr] lg:items-start min-[1440px]:grid-cols-[864px_433px]">
          <div className="lg:pt-2.5">
            <div className="lg:px-12">
              <SectionHeading
                align="left"
                id="testimonials-title"
                overline={content.introduction.overline}
                title={content.introduction.title}
              />
            </div>
            <div className="mt-[50px] space-y-0">
              {content.items.map((testimonial) => (
                <figure
                  className="content-scroll-reveal px-[30px] py-10 xl:min-h-[300px]"
                  key={testimonial.author}
                >
                  <blockquote className="font-display text-center text-xl leading-[1.2] text-ink">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-center">
                    <strong className="block text-lg font-medium text-brand">
                      {testimonial.author}
                    </strong>
                    <span className="mt-1 block text-sm text-muted">
                      {testimonial.location}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="relative aspect-[433/599] overflow-hidden">
            <Image
              alt=""
              className="object-cover"
              fill
              sizes="(min-width: 80rem) 433px, (min-width: 64rem) 32vw, calc(100vw - 40px)"
              src="https://ahujaresidences.com/wp-content/uploads/2025/05/Untitledx-1.jpg"
            />
          </div>
        </div>
      </section>
      <ContactCta
        contactLabel={content.contact.contactLabel}
        description={content.contact.description}
        expertLabel={content.contact.expertLabel}
        imageAlt={content.contact.imageAlt}
        overline={content.contact.overline}
        title={content.contact.title}
      />
    </main>
  );
}
