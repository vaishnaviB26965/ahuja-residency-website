import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { queryResourcePage } from "@/cms/queries/resource-pages";
import { querySiteSettings } from "@/cms/queries/site-settings";
import { mapCmsContactCta } from "@/cms/site-settings-data";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ContactCta } from "../_components/ContactCta";
import { PageIntroNew } from "../_components/PageIntroNew";
import { PageHero } from "../_components/PageHero";
import { SectionHeading } from "../_components/SectionHeading";

type TestimonialsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: TestimonialsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const page = await queryResourcePage(locale, "testimonials");
  if (!page || page.pageKey !== "testimonials") notFound();

  return getLocalizedPageMetadata({
    locale,
    metadata: { description: page.seoDescription, title: page.seoTitle },
    path: "/testimonials/",
  });
}

export default async function TestimonialsPage({
  params,
  searchParams,
}: TestimonialsPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const [page, settings] = await Promise.all([
    queryResourcePage(locale, "testimonials"),
    querySiteSettings(locale),
  ]);
  if (!page || page.pageKey !== "testimonials") notFound();
  const contact = mapCmsContactCta(settings);
  const usesNewDesign = resolveDesignReview(query.design).design === "new";

  return (
    <main
      className={usesNewDesign ? "blog-design-system bg-page testimonials-typography-new" : undefined}
      id="main-content"
    >
      {usesNewDesign ? (
        <PageIntroNew description={page.seoDescription} title={page.title} />
      ) : (
        <PageHero
          heightClassName="h-[310px] nav:h-[400px]"
          image={page.heroImage.url}
          overlayClassName="bg-black/10"
          title={page.title}
          titleClassName="text-[3.125rem] leading-none"
        />
      )}
      <section
        aria-labelledby="testimonials-title"
        className={
          usesNewDesign
            ? "px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(2.5rem,5vw,4.5rem)]"
            : "px-5 py-[15px] sm:px-8 lg:px-[50px] lg:py-[60px]"
        }
      >
        <div className={`mx-auto grid max-w-[1340px] gap-5 lg:grid-cols-[2fr_1fr] lg:items-start min-[1440px]:grid-cols-[864px_433px] ${usesNewDesign ? "lg:gap-[clamp(2rem,5vw,5rem)]" : ""}`}>
          <div className="lg:pt-2.5">
            <div className="lg:px-12">
              <SectionHeading
                align="left"
                id="testimonials-title"
                marker={!usesNewDesign}
                overline={page.introduction.overline}
                title={page.introduction.title}
              />
            </div>
            <div className={usesNewDesign ? "mt-10 grid gap-px bg-rule sm:grid-cols-2" : "mt-[50px] space-y-0"}>
              {page.testimonials.map((testimonial) => (
                <figure
                  className={
                    usesNewDesign
                      ? "content-scroll-reveal bg-page px-[clamp(1rem,2.5vw,2rem)] py-[clamp(1.5rem,3vw,2.5rem)]"
                      : "content-scroll-reveal px-[30px] py-10 xl:min-h-[300px]"
                  }
                  key={testimonial.author}
                >
                  <blockquote className={`font-display text-center text-xl text-ink ${usesNewDesign ? "leading-[1.45] font-light" : "leading-[1.2]"}`}>
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-center">
                    <strong className="block text-lg font-medium text-brand">
                      {testimonial.author}
                    </strong>
                    {testimonial.location ? (
                      <span className="mt-1 block text-sm text-muted">
                        {testimonial.location}
                      </span>
                    ) : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="relative aspect-[433/599] overflow-hidden">
            <Image
              alt={page.sideImage.alt}
              className="object-cover"
              fill
              sizes="(min-width: 80rem) 433px, (min-width: 64rem) 32vw, calc(100vw - 40px)"
              src={page.sideImage.url}
            />
          </div>
        </div>
      </section>
      <ContactCta {...contact} design={usesNewDesign ? "new" : undefined} />
    </main>
  );
}
