import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locales";
import { getTranslations } from "next-intl/server";
import { Suspense, type ReactNode } from "react";
import { addDesignReviewToHref } from "@/design-review";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SiteFooterDesignSwitch } from "./SiteFooterDesignSwitch";

const overviewLinks = [
  ["about", "/about-us/"],
  ["blogs", "/blogs/"],
  ["pictureGallery", "/our-gallery/"],
  ["careers", "/careers/"],
] as const;

const quickLinks = [
  ["contact", "/contact-us/"],
  ["banquets", "/banquets/"],
  ["hotels", "/hotels/"],
  ["apartments", "/service-apartments/"],
  ["partner", "/partner-with-us/"],
] as const;

export async function SiteFooter({ locale }: { locale: Locale }) {
  const [footer, navigation] = await Promise.all([
    getTranslations({ locale, namespace: "footer" }),
    getTranslations({ locale, namespace: "navigation" }),
  ]);

  const current = (
    <footer className="site-footer-current flex min-h-[979px] flex-col bg-brand px-5 pt-[30px] text-white sm:min-h-[747px] sm:px-8 nav:min-h-[502px]">
      <div className="mx-auto grid max-w-[1340px] grid-cols-2 gap-x-7 gap-y-10 pb-[30px] lg:grid-cols-[2fr_1fr_1fr_2fr] lg:gap-10">
        <div className="col-span-2 text-center sm:col-span-1 sm:text-left lg:col-span-1">
          <Image
            alt={navigation("homeLabel")}
            className="mx-auto h-auto w-[200px] sm:mx-0"
            height={150}
            src="https://ahujaresidences.com/wp-content/uploads/2025/01/ahija-new-white-logo.png"
            width={299}
          />
          <p className="mx-auto mt-5 max-w-sm text-base leading-[1.7] sm:mx-0">
            {footer("summary")}
          </p>
          <div className="mt-5 flex justify-center gap-3 sm:justify-start">
            <SocialLink
              href="https://www.facebook.com/AhujaResidences"
              label={footer("socialFacebook")}
            >
              f
            </SocialLink>
            <SocialLink
              href="https://www.instagram.com/ahuja.residences/"
              label={footer("socialInstagram")}
            >
              ◎
            </SocialLink>
            <SocialLink
              href="https://www.youtube.com/@ahujaresidences"
              label={footer("socialYouTube")}
            >
              ▶
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/company/ahuja-residences"
              label={footer("socialLinkedIn")}
            >
              in
            </SocialLink>
          </div>
        </div>
        <FooterLinks
          links={overviewLinks.map(([key, href]) => [navigation(key), href] as const)}
          title={footer("overview")}
        />
        <FooterLinks
          links={quickLinks.map(([key, href]) => [navigation(key), href] as const)}
          title={footer("quickLinks")}
        />
        <div className="col-span-2 sm:col-span-1 lg:col-span-1">
          <h2 className="font-display text-[1.3125rem] leading-[1.2] font-normal text-[#e8e8de]">
            {footer("contact")}
          </h2>
          <address className="mt-5 space-y-4 text-base leading-[1.7] not-italic text-[#bfbfbf]">
            <a
              className="block hover:underline"
              href="https://maps.app.goo.gl/LyqiFD5FSsQrunjw5"
            >
              {footer("address")}
            </a>
            <a className="block hover:underline" href="tel:+918899770770">
              +91 8899770770
            </a>
          </address>
        </div>
      </div>
      <p className="mt-auto w-full max-w-[1340px] self-center border-t border-white/15 py-5 text-center text-sm text-[#bfbfbf] sm:text-base">
        {footer("copyright")}
      </p>
    </footer>
  );

  const redesignLink = (href: string) => addDesignReviewToHref(href, "new");
  const redesign = (
    <footer className="site-footer-new" id="site-footer">
      <div className="site-footer-new-grid">
        <div className="site-footer-new-identity">
          <Image
            alt={navigation("homeLabel")}
            height={85}
            src="https://ahujaresidences.com/wp-content/uploads/2025/01/ahija-new-white-logo.png"
            width={170}
          />
          <address>
            <a href="https://maps.app.goo.gl/LyqiFD5FSsQrunjw5">
              {footer("redesign.address")}
            </a>
          </address>
          <a className="site-footer-new-phone" href="tel:+918899770770">
            +91 8899 770770
          </a>
          <a className="site-footer-new-email" href={`mailto:${footer("email")}`}>
            {footer("email")}
          </a>
        </div>
        <NewFooterLinks
          links={[
            [navigation("allStays"), redesignLink("/blogs/search-listing/")],
            [navigation("hotels"), redesignLink("/hotels/")],
            [navigation("apartments"), redesignLink("/service-apartments/")],
            [navigation("managedHousing"), redesignLink("/managed-housing/")],
          ]}
          title={footer("stay")}
        />
        <NewFooterLinks
          links={[
            [footer("redesign.story"), redesignLink("/about-us/")],
            [navigation("leadership"), redesignLink("/our-team/")],
            [navigation("managedHousing"), redesignLink("/managed-housing/")],
            [navigation("limePropCare"), redesignLink("/our-team/#sister-companies")],
            [navigation("yuhiHospitality"), redesignLink("/our-team/#sister-companies")],
            [navigation("partner"), redesignLink("/partner-with-us/")],
            [navigation("careers"), redesignLink("/careers/")],
          ]}
          title={footer("company")}
        />
        <NewFooterLinks
          links={[
            [footer("redesign.contact"), redesignLink("/contact-us/")],
            [navigation("faqs"), redesignLink("/faqs/")],
            [
              navigation("whistleblower"),
              redesignLink("/whistleblower-policy/"),
            ],
          ]}
          title={footer("guestSupport")}
        />
      </div>
      <div className="site-footer-new-bottom">
        <span>{footer("redesign.copyright")}</span>
        <Suspense fallback={null}>
          <LanguageSwitcher overlay />
        </Suspense>
      </div>
    </footer>
  );

  return <SiteFooterDesignSwitch current={current} redesign={redesign} />;
}

function FooterLinks({
  links,
  title,
}: {
  links: readonly (readonly [string, string])[];
  title: string;
}) {
  return (
    <div>
      <h2 className="font-display text-[1.3125rem] leading-[1.2] font-normal text-[#e8e8de]">{title}</h2>
      <ul className="mt-5 space-y-3 text-[0.9375rem] leading-[1.65] text-white">
        {links.map(([label, href]) => (
          <li key={`${label}-${href}`}>
            <Link className="hover:underline" href={href}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialLink({
  children,
  href,
  label,
}: {
  children: ReactNode;
  href: string;
  label: string;
}) {
  return (
    <a
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 text-sm hover:bg-white hover:text-brand"
      href={href}
    >
      {children}
    </a>
  );
}

function NewFooterLinks({
  links,
  title,
}: {
  links: readonly (readonly [string, string])[];
  title: string;
}) {
  return (
    <div className="site-footer-new-links">
      <h2>{title}</h2>
      <ul>
        {links.map(([label, href]) => (
          <li key={`${label}-${href}`}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
