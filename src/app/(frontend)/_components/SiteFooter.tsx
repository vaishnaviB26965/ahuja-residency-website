import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const overviewLinks = [
  ["About Us", "/about-us/"],
  ["Blogs", "/blogs/"],
  ["Picture Gallery", "/our-gallery/"],
  ["Careers", "/careers/"],
] as const;

const quickLinks = [
  ["Contact Us", "/contact-us/"],
  ["Banquets", "/banquets/"],
  ["Hotels", "/hotels/"],
  ["Serviced Apartments", "/service-apartments/"],
  ["Partner with us", "/partner-with-us/"],
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-[#173f73] px-5 pt-12 text-white sm:px-8">
      <div className="mx-auto grid max-w-[1320px] gap-12 pb-12 md:grid-cols-2 lg:grid-cols-[1.25fr_.75fr_.9fr_1.4fr]">
        <div className="text-center md:text-left">
          <Image
            alt="Ahuja Residences"
            className="mx-auto h-auto w-[210px] md:mx-0"
            height={105}
            src="https://ahujaresidences.com/wp-content/uploads/2025/01/ahija-new-white-logo.png"
            width={260}
          />
          <p className="mx-auto mt-8 max-w-sm text-base leading-7 md:mx-0">
            Established in 1982, Ahuja Residences is one of India&apos;s leading
            providers of diverse and quality accommodation solutions.
          </p>
          <div className="mt-7 flex justify-center gap-3 md:justify-start">
            <SocialLink
              href="https://www.facebook.com/AhujaResidences"
              label="Facebook"
            >
              f
            </SocialLink>
            <SocialLink
              href="https://www.instagram.com/ahuja.residences/"
              label="Instagram"
            >
              ◎
            </SocialLink>
            <SocialLink
              href="https://www.youtube.com/@ahujaresidences"
              label="YouTube"
            >
              ▶
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/company/ahuja-residences"
              label="LinkedIn"
            >
              in
            </SocialLink>
          </div>
        </div>
        <FooterLinks links={overviewLinks} title="Overview" />
        <FooterLinks links={quickLinks} title="Quick Links" />
        <div>
          <h2 className="font-display text-2xl font-normal">Contact</h2>
          <address className="mt-7 space-y-5 text-base leading-7 not-italic">
            <a
              className="block hover:underline"
              href="https://maps.app.goo.gl/LyqiFD5FSsQrunjw5"
            >
              Corporate Office - AHUJA RESIDENCY Pvt.Ltd. 302A-304, Emaar MGF
              Palm Springs Plaza Golf Course Road, Sector 54, Gurugram – 122002
            </a>
            <a className="block hover:underline" href="tel:+918899770770">
              +91 8899770770
            </a>
          </address>
        </div>
      </div>
      <p className="mx-auto max-w-[1320px] border-t border-white/15 py-7 text-center text-sm sm:text-base">
        All Rights Reserved © Copyright 2026 Ahuja Residency Pvt Ltd
      </p>
    </footer>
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
      <h2 className="font-display text-2xl font-normal">{title}</h2>
      <ul className="mt-7 space-y-4 text-base">
        {links.map(([label, href]) => (
          <li key={href}>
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
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 text-sm hover:bg-white hover:text-[#173f73]"
      href={href}
    >
      {children}
    </a>
  );
}
