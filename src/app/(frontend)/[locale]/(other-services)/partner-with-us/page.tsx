import Image from "next/image";
import type { Metadata } from "next";
import { queryTeamMembers } from "@/cms/queries/team";
import {
  getPartnerContent,
  type PartnerContent,
} from "@/content/partner";
import { addDesignReviewToHref, resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ProfileCard } from "../../about-us/_components/ProfileCard";
import { ActionLink } from "../../_components/Action";
import { ContactCta } from "../../_components/ContactCta";
import { PageIntroNew } from "../../_components/PageIntroNew";
import { ServiceHero } from "../_components/ServiceHero";
import { ServiceLead } from "../_components/ServiceLead";

const differenceIconPaths = {
  experience: "M7 20v-8l5-5 5 5v8M4 20h16M9 14h6M12 7V3M9 4l3-1 3 1",
  location: "M12 21s6-6.2 6-12A6 6 0 0 0 6 9c0 5.8 6 12 6 12Zm0-9.5A2.5 2.5 0 1 0 12 6a2.5 2.5 0 0 0 0 5.5Z",
  operations: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  portfolio: "M4 8h16v12H4V8Zm3 0V5h10v3M8 12h8M8 16h5",
  reputation: "m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z",
} as const;

type PartnerWithUsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: PartnerWithUsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = (await getPartnerContent(locale));

  return getLocalizedPageMetadata({
    locale,
    metadata,
    path: "/partner-with-us/",
  });
}

export default async function PartnerWithUsPage({
  params,
  searchParams,
}: PartnerWithUsPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getPartnerContent(locale));
  const review = resolveDesignReview(query.design);
  const design = review.enabled ? review.design : undefined;
  const leaders = (await queryTeamMembers(locale)).filter((member) => member.showOnPartner);

  return (
    <main
      className={design === "new" ? "pattern-page-new" : undefined}
      id="main-content"
    >
      {design === "new" ? (
        <PageIntroNew title={content.hero.title} />
      ) : (
        <ServiceHero image={content.hero.image} title={content.hero.title} />
      )}

      <ServiceLead
        label={content.lead.label}
        locale={locale}
        title={content.lead.title}
        variant="partner"
      >
        {content.lead.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </ServiceLead>

      <section
        aria-labelledby="ahuja-difference-title"
        className="partner-differences min-h-[1457px] bg-[#b9d5e8] px-5 py-[60px] nav:mt-[60px] nav:min-h-[700px] nav:px-10 nav:pt-[85px] nav:pb-[35px] min-[1366px]:mt-0 min-[1366px]:min-h-[645px]"
      >
        <div className="content-scroll-reveal mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[40%_60%] lg:gap-0">
          <div className="nav:pr-[50px] min-[1366px]:pr-[100px]">
            <p className="text-brand text-xs uppercase">
              {content.differences.overline}
            </p>
            <h2
              className="font-display text-brand mt-3 text-[30px] leading-[1.1] font-normal"
              id="ahuja-difference-title"
            >
              {content.differences.title}
            </h2>
            <DifferenceCard difference={content.differences.items[0]} featured />
          </div>
          <div className="grid gap-x-[50px] gap-y-[60px] sm:grid-cols-2 nav:min-h-[580px] nav:pt-10 min-[1366px]:min-h-[525px]">
            {content.differences.items.slice(1).map((difference) => (
              <DifferenceCard difference={difference} key={difference.title} />
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="why-partner-title"
        className="partner-reasons px-5 pb-[50px]"
      >
        <h2
          className="font-display flex min-h-[90px] items-center justify-center text-center text-[30px] leading-none font-normal text-black nav:mt-[70px] nav:min-h-[50px] min-[1366px]:mt-[50px]"
          id="why-partner-title"
        >
          {content.reasons.title}
        </h2>
        <div className="content-scroll-reveal mx-auto mt-5 grid max-w-[1180px] gap-5 py-[10px] nav:mt-[70px] nav:grid-cols-3 min-[1366px]:mt-[11px] min-[1366px]:max-w-[1340px]">
          {content.reasons.items.map((reason, index) => {
            const cardSize =
              index === 2
                ? "min-h-[322px] nav:min-h-[303px] min-[1366px]:min-h-[312px]"
                : "min-h-[291px] nav:min-h-[303px] min-[1366px]:min-h-[312px]";

            return (
              <article
                className={`bg-[#e3e7af] px-5 py-5 text-center ${cardSize}`}
                key={reason.title}
              >
                <Image
                  alt=""
                  aria-hidden="true"
                  className="mx-auto h-[98px] w-[98px] object-contain"
                  height={128}
                  src={reason.icon}
                  width={128}
                />
                <h3 className="font-display text-brand mt-4 text-[26.24px] leading-[1.15] font-normal">
                  {reason.title}
                </h3>
                <p className="mt-2 text-base leading-[1.5] font-medium text-black nav:mt-4 nav:leading-[1.55]">
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {leaders.length > 0 ? <section
        aria-labelledby="partner-leadership-title"
        className="partner-leadership px-5 sm:px-10"
      >
        <div className="flex min-h-[437px] flex-col items-center justify-center nav:min-h-[280px] min-[1366px]:min-h-[165px]">
          <h2
            className="font-display text-brand text-center text-[26.24px] leading-[1.15] font-normal"
            id="partner-leadership-title"
          >
            {content.leadership.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[1000px] text-center text-base leading-7 text-[#333]">
            {content.leadership.description}
          </p>
        </div>
        <div className="mx-auto mt-[30px] grid min-h-[1687px] max-w-[1180px] gap-5 py-[10px] nav:mt-5 nav:min-h-[598px] nav:grid-cols-3 nav:gap-0 min-[1366px]:min-h-[652px] min-[1366px]:max-w-[1340px]">
          {leaders.map((leader) => (
            <div
              className="min-h-[542px] nav:min-h-[578px] nav:px-[10px] min-[1366px]:min-h-[632px]"
              key={leader.id}
            >
              <ProfileCard
                actions={
                  <ActionLink
                    href={
                      design
                        ? addDesignReviewToHref(design === "new" ? "/our-team/" : "/about-us/#our_team", design)
                        : "/about-us/#our_team"
                    }
                  >
                    {content.leadership.knowMore}
                  </ActionLink>
                }
                imageSizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, calc(100vw - 40px)"
                profile={leader}
              />
            </div>
          ))}
        </div>
      </section> : null}

      <div className="mt-5 nav:mt-20">
        <ContactCta
          contactLabel={content.contact.contactLabel}
          description={content.contact.description}
          design={design}
          expertLabel={content.contact.expertLabel}
          imageAlt={content.contact.imageAlt}
          overline={content.contact.overline}
          title={content.contact.title}
          variant="partner"
        />
      </div>
    </main>
  );
}

function DifferenceCard({
  difference,
  featured = false,
}: {
  difference: PartnerContent["differences"]["items"][number];
  featured?: boolean;
}) {
  return (
    <article className={featured ? "mt-[70px]" : ""}>
      <DifferenceIcon name={difference.icon} />
      <h3 className="font-display text-brand mt-4 text-xl leading-tight font-normal">
        {difference.title}
      </h3>
      <p className="mt-3 text-base leading-[1.55] text-[#333]">
        {difference.description}
      </p>
    </article>
  );
}

function DifferenceIcon({ name }: { name: string }) {
  const path = differenceIconPaths[name as keyof typeof differenceIconPaths];

  if (!path) {
    throw new Error(`Unknown partner difference icon: ${name}`);
  }

  return (
    <svg
      aria-hidden="true"
      className="h-14 w-14 text-brand"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d={path}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.25"
      />
    </svg>
  );
}
