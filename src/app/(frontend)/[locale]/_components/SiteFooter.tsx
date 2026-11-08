import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Suspense, type ReactNode } from "react";

import { querySiteSettings } from "@/cms/queries/site-settings";
import { mapCmsSiteShell } from "@/cms/site-settings-data";
import { LanguageSwitcher } from "./LanguageSwitcher";
import "./whatsapp-contact.css";

// Existing public WordPress destination and preset message; user sends in WhatsApp.
const whatsappHref = `https://wa.me/918899770770?${new URLSearchParams({
  text: "Hi, interested in Ahuja Residences—stay options, hotels, service apartments, corporate tie-ups, banquet facilities",
})}`;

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
  const copyright = settings.legalNotice
    ? `© ${new Date().getFullYear()} ${settings.legalNotice}`
    : undefined;
  const socialIcons = {
    facebook: "f",
    instagram: "◎",
    youtube: "▶",
    linkedin: "in",
  } as const;
  const socialLabels = {
    facebook: footer("socialFacebook"),
    instagram: footer("socialInstagram"),
    youtube: footer("socialYouTube"),
    linkedin: footer("socialLinkedIn"),
  };
  const socialProfiles = settings.socialProfiles.length
    ? settings.socialProfiles
    : [
        {
          platform: "facebook" as const,
          url: "https://www.facebook.com/AhujaResidences",
        },
        {
          platform: "instagram" as const,
          url: "https://www.instagram.com/ahuja.residences/",
        },
        {
          platform: "youtube" as const,
          url: "https://www.youtube.com/@ahujaresidences",
        },
        {
          platform: "linkedin" as const,
          url: "https://www.linkedin.com/company/ahuja-residences",
        },
      ];

  const footerContent = (
    <footer className="site-footer-new" id="site-footer">
      <div className="site-footer-new-grid">
        <div className="site-footer-new-identity">
          <Image
            alt={navigation("homeLabel")}
            height={85}
            src={
              settings.footerLogo ?? "/brand/ahuja-residences-logo-white.svg"
            }
            width={170}
          />
          <address>
            <a href={mapHref}>
              {settings.address ?? footer("redesign.address")}
            </a>
          </address>
          {settings.phones.length ? (
            settings.phones.map((phone) => (
              <a
                key={phone.id ?? phone.number}
                className="site-footer-new-phone"
                href={`tel:${phone.number.replace(/[ ()-]/g, "")}`}
              >
                {phone.label} {phone.number}
              </a>
            ))
          ) : (
            <a className="site-footer-new-phone" href="tel:+918899770770">
              +91 8899 770770
            </a>
          )}
          <a
            className="site-footer-new-email"
            href={`mailto:${settings.email ?? footer("email")}`}
          >
            {settings.email ?? footer("email")}
          </a>
          {settings.footerSummary ? <p>{settings.footerSummary}</p> : null}
          <div className="flex gap-3">
            {socialProfiles.map((profile) => (
              <SocialLink
                key={profile.platform}
                href={profile.url}
                label={socialLabels[profile.platform]}
              >
                {socialIcons[profile.platform]}
              </SocialLink>
            ))}
          </div>
        </div>
        <FooterLinks
          links={[
            [navigation("allStays"), "/blogs/search-listing/"],
            [navigation("hotels"), "/hotels/"],
            [navigation("apartments"), "/service-apartments/"],
          ]}
          title={footer("stay")}
        />
        <FooterLinks
          links={[
            [footer("redesign.story"), "/about-us/"],
            [navigation("leadership"), "/our-team/"],
            [navigation("managedHousing"), "/managed-housing/"],
            [navigation("limePropCare"), "https://www.limepropcare.com/"],
            [navigation("yuhiHospitality"), "https://www.yuhihospitality.com/"],
            [navigation("partner"), "/partner-with-us/"],
            [navigation("careers"), "/careers/"],
            [navigation("blogs"), "/blogs/"],
            [navigation("news"), "/blogs/news/"],
          ]}
          title={footer("company")}
        />
        <FooterLinks
          links={[
            [footer("redesign.contact"), "/contact-us/"],
            [navigation("faqs"), "/faqs/"],
            [navigation("whistleblower"), "/whistleblower-policy/"],
          ]}
          title={footer("guestSupport")}
        />
      </div>
      <div className="site-footer-new-bottom">
        <span>{copyright ?? footer("redesign.copyright")}</span>
        <Suspense fallback={null}>
          <LanguageSwitcher overlay />
        </Suspense>
      </div>
    </footer>
  );

  return (
    <>
      {footerContent}
      <a
        aria-label={footer("whatsapp")}
        className="whatsapp-contact"
        href={whatsappHref}
        rel="noopener noreferrer"
        target="_blank"
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 24 24"
          width="30"
          height="30"
          fill="currentColor"
        >
          <path d="M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.46 0 .1 5.36.1 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.93 11.93 0 0 0 5.8 1.48h.01c6.58 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.48-8.41ZM12.06 21.82a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.9 9.9 0 0 1-1.52-5.26c0-5.47 4.45-9.92 9.93-9.92a9.85 9.85 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.97 9.86Zm5.45-7.43c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.77-1.65-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.11.57-.08 1.77-.72 2.02-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.58-.35Z" />
        </svg>
      </a>
    </>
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

function FooterLinks({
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
