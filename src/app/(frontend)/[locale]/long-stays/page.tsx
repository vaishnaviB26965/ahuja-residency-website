import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { queryResourcePage } from "@/cms/queries/resource-pages";
import { getContactContent } from "@/content/contact";
import { addDesignReviewToHref, resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link, redirect } from "@/i18n/navigation";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import "./long-stays.css";

type Props = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const page = await queryResourcePage(locale, "long-stays");
  if (!page) notFound();
  return getLocalizedPageMetadata({ locale, path: "/long-stays/", metadata: {
    title: page.seoTitle, description: page.seoDescription,
    robots: { index: false, follow: false },
  } });
}

export default async function LongStaysPage({ params, searchParams }: Props) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const review = resolveDesignReview(query.design);
  if (review.design !== "new") {
    redirect({ locale, href: review.enabled ? addDesignReviewToHref("/managed-housing/", "current") : "/managed-housing/" });
  }
  const [page, t] = await Promise.all([queryResourcePage(locale, "long-stays"), getTranslations("longStays")]);
  if (!page || page.pageKey !== "long-stays") notFound();
  const { content, properties } = page;
  const contact = getContactContent(locale).hero;
  return (
    <main className="long-stays-new" id="main-content">
      <section className="long-stays-hero">
        <div>
          <h1>{page.title}</h1>
          <p className="long-stays-introduction">{content.introduction}</p>
          <div className="long-stays-actions">
            <a className="design-button" href="#quote">{t("enquire")}</a>
            <a href={`tel:${contact.phone}`}>{t("call")}</a>
          </div>
          <p className="long-stays-note">{content.note}</p>
        </div>
        <div className="long-stays-hero-image"><Image alt={page.heroImage.alt} fill priority sizes="(min-width: 861px) 48vw, 100vw" src={page.heroImage.url} /></div>
      </section>
      <section className="long-stays-audiences" aria-labelledby="long-stays-who">
        <h2 id="long-stays-who">{content.audiencesTitle}</h2>
        <p>{content.audiencesIntroduction}</p>
        <div className="long-stays-audience-grid">
          {content.audiences?.map((item) => <article key={item.id}><h3>{item.title}</h3><p>{item.description}</p></article>)}
        </div>
      </section>
      <div className="long-stays-details">
        <section aria-labelledby="long-stays-included">
          <h2 id="long-stays-included">{content.amenitiesTitle}</h2>
          <ul className="long-stays-amenities">{content.amenities?.map((item) => <li key={item.id}>{item.label}</li>)}</ul>
          <p className="long-stays-note">{content.amenitiesNote}</p>
        </section>
        <section aria-labelledby="long-stays-how">
          <h2 id="long-stays-how">{content.stepsTitle}</h2>
          <ol className="long-stays-steps">{content.steps?.map((item) => <li key={item.id}><h3>{item.title}</h3><p>{item.description}</p></li>)}</ol>
        </section>
      </div>
      <section className="long-stays-contact" id="quote" aria-labelledby="long-stays-contact-title">
        <div><h2 id="long-stays-contact-title">{content.contactTitle}</h2><p>{content.contactDescription}</p></div>
        <div>
          <p>{t("contactNote")}</p>
          <div className="long-stays-actions">
            <a className="design-button" href={`mailto:${contact.email}`}>{t("email")}</a>
            <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
          </div>
          <Link href={addDesignReviewToHref("/faqs/#direct", "new")}>{t("cityContacts")}</Link>
          <Link href={addDesignReviewToHref("/managed-housing/", "new")}>{t("companyHousing")}</Link>
        </div>
      </section>
      {properties.length > 0 ? <section className="long-stays-properties" aria-labelledby="long-stays-properties-title">
        <div className="long-stays-properties-heading"><h2 id="long-stays-properties-title">{content.featuredTitle}</h2><Link href={addDesignReviewToHref("/service-apartments/", "new")}>{t("explore")}</Link></div>
        <div className="long-stays-property-grid">{properties.map((property) => <article key={property.slug}>
          <Link href={addDesignReviewToHref(property.href, "new")}>
            <div className="long-stays-property-image"><Image alt="" fill sizes="(min-width: 861px) 30vw, 92vw" src={property.redesignListingImage ?? property.image} /></div>
            <h3>{property.title}</h3>
            <p>{property.redesignSummary ?? property.summary}</p>
            <span>{t("view")}</span>
          </Link>
        </article>)}</div>
      </section> : null}
      <nav className="long-stays-mobile-actions" aria-label={t("contactTitle")}><a href="#quote">{t("enquire")}</a><a href={`tel:${contact.phone}`}>{t("call")}</a></nav>
    </main>
  );
}
