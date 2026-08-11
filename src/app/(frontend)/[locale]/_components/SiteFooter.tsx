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
    <footer className="flex min-h-[979px] flex-col bg-brand px-5 pt-[30px] text-white sm:min-h-[747px] sm:px-8 nav:min-h-[502px]">
      <div className="mx-auto grid max-w-[1340px] grid-cols-2 gap-x-7 gap-y-10 pb-[30px] lg:grid-cols-[2fr_1fr_1fr_2fr] lg:gap-10">
        <div className="col-span-2 text-center sm:col-span-1 sm:text-left lg:col-span-1">
          <Image
            alt="Ahuja Residences"
            className="mx-auto h-auto w-[200px] sm:mx-0"
            height={150}
            src="https://ahujaresidences.com/wp-content/uploads/2025/01/ahija-new-white-logo.png"
            width={299}
          />
          <p className="mx-auto mt-5 max-w-sm text-base leading-[1.7] sm:mx-0">
            Established in 1982, Ahuja Residences is one of India&apos;s leading
            providers of diverse and quality accommodation solutions.
          </p>
          <div className="mt-5 flex justify-center gap-3 sm:justify-start">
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
        <div className="col-span-2 sm:col-span-1 lg:col-span-1">
          <h2 className="font-display text-xl leading-6 font-normal text-[#e8e8de]">
            Contact
          </h2>
          <address className="mt-5 space-y-4 text-base leading-[1.7] not-italic text-[#bfbfbf]">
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
      <p className="mt-auto w-full max-w-[1340px] self-center border-t border-white/15 py-5 text-center text-sm text-[#bfbfbf] sm:text-base">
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
      <h2 className="font-display text-xl leading-6 font-normal text-[#e8e8de]">{title}</h2>
      <ul className="font-display mt-5 space-y-3 text-base text-white">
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
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 text-sm hover:bg-white hover:text-brand"
      href={href}
    >
      {children}
    </a>
  );
}
