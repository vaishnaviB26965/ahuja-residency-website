import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locales";
import { getTranslations } from "next-intl/server";
import { Suspense, type ReactNode } from "react";
import { addDesignReviewToHref } from "@/design-review";
import { querySiteSettings } from "@/cms/queries/site-settings";
import { mapCmsSiteShell } from "@/cms/site-settings-data";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SiteFooterDesignSwitch } from "./SiteFooterDesignSwitch";
import "./whatsapp-contact.css";

// Existing public WordPress destination and preset message; user sends in WhatsApp.
const whatsappHref = `https://wa.me/918899770770?${new URLSearchParams({
  text: "Hi, interested in Ahuja Residences—stay options, hotels, service apartments, corporate tie-ups, banquet facilities",
})}`;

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
  const [footer, navigation, siteSettings] = await Promise.all([
    getTranslations({ locale, namespace: "footer" }),
    getTranslations({ locale, namespace: "navigation" }),
    querySiteSettings(locale),
  ]);
  const settings = mapCmsSiteShell(siteSettings);
  const mapHref = settings.address
    ? `https://www.google.com/maps/search/?${new URLSearchParams({ api: "1", query: settings.address })}`
    : "https://maps.app.goo.gl/LyqiFD5FSsQrunjw5";
  const copyright = settings.legalNotice ? `© ${new Date().getFullYear()} ${settings.legalNotice}` : undefined;
  const socialIcons = { facebook: "f", instagram: "◎", youtube: "▶", linkedin: "in" } as const;
  const socialLabels = { facebook: footer("socialFacebook"), instagram: footer("socialInstagram"), youtube: footer("socialYouTube"), linkedin: footer("socialLinkedIn") };
  const socialProfiles = settings.socialProfiles.length ? settings.socialProfiles : [
    { platform: "facebook" as const, url: "https://www.facebook.com/AhujaResidences" },
    { platform: "instagram" as const, url: "https://www.instagram.com/ahuja.residences/" },
    { platform: "youtube" as const, url: "https://www.youtube.com/@ahujaresidences" },
    { platform: "linkedin" as const, url: "https://www.linkedin.com/company/ahuja-residences" },
  ];

  const current = (
    <footer className="site-footer-current flex min-h-[979px] flex-col bg-brand px-5 pt-[30px] text-white sm:min-h-[747px] sm:px-8 nav:min-h-[502px]">
      <div className="mx-auto grid max-w-[1340px] grid-cols-2 gap-x-7 gap-y-10 pb-[30px] lg:grid-cols-[2fr_1fr_1fr_2fr] lg:gap-10">
        <div className="col-span-2 text-center sm:col-span-1 sm:text-left lg:col-span-1">
          <Image
            alt={navigation("homeLabel")}
            className="mx-auto h-auto w-[200px] sm:mx-0"
            height={150}
            src={settings.footerLogo ?? "https://ahujaresidences.com/wp-content/uploads/2025/01/ahija-new-white-logo.png"}
            width={299}
          />
          <p className="mx-auto mt-5 max-w-sm text-base leading-[1.7] sm:mx-0">
            {settings.footerSummary ?? footer("summary")}
          </p>
          <div className="mt-5 flex justify-center gap-3 sm:justify-start">
            {socialProfiles.map(profile => <SocialLink key={profile.platform} href={profile.url} label={socialLabels[profile.platform]}>{socialIcons[profile.platform]}</SocialLink>)}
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
              href={mapHref}
            >
              {settings.address ?? footer("address")}
            </a>
            {settings.phones.length ? settings.phones.map(phone => <a key={phone.id ?? phone.number} className="block hover:underline" href={`tel:${phone.number.replace(/[ ()-]/g, "")}`}>{phone.label} {phone.number}</a>) : <a className="block hover:underline" href="tel:+918899770770">+91 8899770770</a>}
            {settings.email ? <a className="block hover:underline" href={`mailto:${settings.email}`}>{settings.email}</a> : null}
            <a className="block py-2 hover:underline" href={whatsappHref} rel="noreferrer">
              {footer("whatsapp")}
            </a>
          </address>
        </div>
      </div>
      <p className="mt-auto w-full max-w-[1340px] self-center border-t border-white/15 py-5 text-center text-sm text-[#bfbfbf] sm:text-base">
        {copyright ?? footer("copyright")}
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
            src={settings.footerLogo ?? "/brand/ahuja-residences-logo-white.svg"}
            width={170}
          />
          <address>
            <a href={mapHref}>
              {settings.address ?? footer("redesign.address")}
            </a>
          </address>
          {settings.phones.length ? settings.phones.map(phone => <a key={phone.id ?? phone.number} className="site-footer-new-phone" href={`tel:${phone.number.replace(/[ ()-]/g, "")}`}>{phone.label} {phone.number}</a>) : <a className="site-footer-new-phone" href="tel:+918899770770">+91 8899 770770</a>}
          <a className="site-footer-new-email" href={`mailto:${settings.email ?? footer("email")}`}>
            {settings.email ?? footer("email")}
          </a>
          <a className="site-footer-new-email py-2" href={whatsappHref} rel="noreferrer">
            {footer("whatsapp")}
          </a>
          {settings.footerSummary ? <p>{settings.footerSummary}</p> : null}
          {settings.socialProfiles.length ? <div className="flex gap-3">{settings.socialProfiles.map(profile => <SocialLink key={profile.platform} href={profile.url} label={socialLabels[profile.platform]}>{socialIcons[profile.platform]}</SocialLink>)}</div> : null}
        </div>
        <NewFooterLinks
          links={[
            [navigation("allStays"), redesignLink("/blogs/search-listing/")],
            [navigation("hotels"), redesignLink("/hotels/")],
            [navigation("apartments"), redesignLink("/service-apartments/")],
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
            [navigation("blogs"), redesignLink("/blogs/")],
            [navigation("news"), redesignLink("/blogs/news/")],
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
        <span>{copyright ?? footer("redesign.copyright")}</span>
        <Suspense fallback={null}>
          <LanguageSwitcher flags={false} overlay />
        </Suspense>
      </div>
    </footer>
  );

  return (
    <>
      <SiteFooterDesignSwitch current={current} redesign={redesign} />
      <a
        aria-label={footer("whatsapp")}
        className="whatsapp-contact"
        href={whatsappHref}
        rel="noopener noreferrer"
        target="_blank"
      >
        <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.46 0 .1 5.36.1 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.93 11.93 0 0 0 5.8 1.48h.01c6.58 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.48-8.41ZM12.06 21.82a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.9 9.9 0 0 1-1.52-5.26c0-5.47 4.45-9.92 9.93-9.92a9.85 9.85 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.97 9.86Zm5.45-7.43c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.77-1.65-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.11.57-.08 1.77-.72 2.02-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.58-.35Z" />
        </svg>
      </a>
    </>
  );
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
