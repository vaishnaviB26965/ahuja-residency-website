import Image from "next/image";
import Link from "next/link";

type NavigationItem = {
  label: string;
  href?: string;
  external?: boolean;
  children?: readonly NavigationItem[];
};

const navigation: readonly NavigationItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About us",
    href: "/about-us/",
    children: [
      { label: "Overview", href: "/about-us/#overview" },
      { label: "Our Team", href: "/about-us/#our_team" },
    ],
  },
  {
    label: "Accommodation",
    children: [
      { label: "Hotels", href: "/hotels/" },
      { label: "Serviced Apartments", href: "/service-apartments/" },
    ],
  },
  {
    label: "Restaurants & Banquets",
    href: "/restaurants-banquet/",
    children: [
      { label: "Food & Beverages", href: "/food-beverages/" },
      { label: "Asagao (A Japanese restaurant)", href: "/asagao/" },
      {
        label: "Café Breeze (All day dining restaurant)",
        href: "/cafe-breeze/",
      },
      { label: "Meetings & Conferences", href: "/meetings/" },
      { label: "Banquets", href: "/banquets/" },
      {
        label: "Locations",
        children: [
          { label: "Gurugram", href: "/gurugram/" },
          { label: "New Delhi", href: "/new-delhi/" },
          { label: "Pune", href: "/pune/" },
        ],
      },
    ],
  },
  {
    label: "Other Services",
    children: [
      { label: "Managed Housing", href: "/managed-housing/" },
      { label: "Partner With Us", href: "/partner-with-us/" },
      { label: "Hospitality services", href: "/hospitality-services/" },
    ],
  },
  {
    label: "Resources",
    children: [
      { label: "News", href: "/blogs/news/" },
      { label: "Gallery", href: "/our-gallery/" },
      { label: "Blogs", href: "/blogs/" },
      { label: "Testimonials", href: "/testimonials/" },
      { label: "FAQs", href: "/faqs/" },
      { label: "WhistleBlower Policy", href: "/whistleblower-policy/" },
    ],
  },
  {
    label: "Careers",
    href: "https://ahujaresidencycareers.peoplestrong.com/home",
    external: true,
  },
  { label: "Contact Us", href: "/contact-us/" },
  {
    label: "EN",
    href: "/",
    children: [{ label: "JA", href: "/ja/" }],
  },
];

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      className="h-3 w-3 transition-transform"
      fill="none"
      viewBox="0 0 12 8"
    >
      <path
        d="m1 1 5 5 5-5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function NavigationLink({
  item,
  level,
}: {
  item: NavigationItem;
  level: number;
}) {
  const className =
    level === 1
      ? "block py-3 pr-12 text-sm font-medium text-ink transition-colors hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:px-2 lg:py-8 lg:pr-7 lg:text-[0.78rem] lg:text-white lg:hover:text-white/75 lg:focus-visible:outline-white"
      : "block py-2.5 pr-12 text-sm leading-5 text-ink transition-colors hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  if (!item.href) {
    return null;
  }

  if (item.external) {
    return (
      <a
        aria-label={`${item.label} (opens in a new tab)`}
        className={className}
        href={item.href}
        rel="noopener noreferrer"
        target="_blank"
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link className={className} href={item.href}>
      {item.label}
    </Link>
  );
}

function NavigationItems({
  items,
  level = 1,
}: {
  items: readonly NavigationItem[];
  level?: number;
}) {
  const listClassName =
    level === 1
      ? "flex flex-col px-5 py-4 lg:flex-row lg:items-center lg:gap-0.5 lg:p-0"
      : level === 2
        ? "site-nav-submenu border-rule hidden border-t bg-surface px-5 py-2 lg:absolute lg:top-full lg:left-0 lg:min-w-64 lg:rounded-b-xl lg:border lg:p-3 lg:shadow-xl"
        : "site-nav-submenu border-rule ml-3 hidden border-l px-4 py-1 lg:absolute lg:top-0 lg:left-full lg:ml-1 lg:min-w-48 lg:rounded-xl lg:border lg:bg-surface lg:p-3 lg:shadow-xl";

  return (
    <ul className={listClassName}>
      {items.map((item) => (
        <li className="site-nav-entry relative" key={`${level}-${item.label}`}>
          {item.children ? (
            <>
              {item.href ? <NavigationLink item={item} level={level} /> : null}
              <details
                className={
                  item.href
                    ? "site-nav-item contents"
                    : "site-nav-item relative"
                }
                name={level === 1 ? "primary-navigation" : undefined}
              >
                {item.href ? (
                  <summary
                    aria-label={`Toggle ${item.label} submenu`}
                    className="absolute top-0 right-0 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:top-1/2 lg:h-8 lg:w-6 lg:-translate-y-1/2 lg:text-white lg:hover:text-white/75 lg:focus-visible:outline-white"
                  >
                    <span className="site-nav-linked-back-label">
                      {item.label}
                    </span>
                    <Chevron />
                  </summary>
                ) : (
                  <summary
                    className={
                      level === 1
                        ? "flex cursor-pointer items-center justify-between py-3 text-sm font-medium text-ink hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:gap-2 lg:px-2 lg:py-8 lg:text-[0.78rem] lg:text-white lg:hover:text-white/75 lg:focus-visible:outline-white"
                        : "flex cursor-pointer items-center justify-between py-2.5 pr-2 text-sm leading-5 text-ink hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    }
                  >
                    <span>{item.label}</span>
                    <Chevron />
                  </summary>
                )}
              </details>
              <NavigationItems items={item.children} level={level + 1} />
            </>
          ) : (
            <NavigationLink item={item} level={level} />
          )}
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header bg-brand sticky top-0 z-50 shadow-md shadow-black/10">
      <a
        className="bg-surface text-brand focus-visible:outline-brand sr-only z-[60] rounded-sm px-4 py-2 font-semibold focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus-visible:outline-2 focus-visible:outline-offset-2"
        href="#main-content"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex min-h-20 max-w-[1440px] items-center justify-between gap-5 px-4 sm:px-6 lg:min-h-24 lg:px-8">
        <Link
          aria-label="Ahuja Residences home"
          className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          href="/"
        >
          <Image
            alt="Ahuja Residences"
            className="h-auto w-[132px] lg:w-[146px]"
            height={150}
            priority
            src="https://ahujaresidences.com/wp-content/uploads/2025/01/ahija-new-white-logo.png"
            width={299}
          />
        </Link>

        <details className="group/mobile static lg:contents">
          <summary
            aria-label="Open navigation menu"
            className="flex cursor-pointer items-center rounded-sm p-2 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
          >
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.75"
              />
            </svg>
          </summary>
          <nav
            aria-label="Primary navigation"
            className="site-mobile-nav bg-surface absolute top-full left-0 hidden h-[calc(100vh-5rem)] w-[250px] max-w-[calc(100%-4rem)] overflow-y-auto border-t border-white/15 group-open/mobile:block lg:static lg:block lg:h-auto lg:w-auto lg:max-w-none lg:shrink-0 lg:overflow-visible lg:border-0 lg:bg-transparent"
          >
            <NavigationItems items={navigation} />
          </nav>
        </details>
      </div>
    </header>
  );
}
