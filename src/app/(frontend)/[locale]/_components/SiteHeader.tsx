"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import {
  addDesignReviewToHref,
  resolveDesignReviewValues,
  type SiteDesign,
} from "@/design-review";
import type { NavigationMessageKey } from "@/i18n/messages";
import { Link, usePathname } from "@/i18n/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SiteHeaderNew } from "./SiteHeaderNew";

type NavigationItem = {
  children?: readonly NavigationItem[];
  href?: string;
  labelKey: NavigationLabelKey;
};

type NavigationLabelKey = Exclude<
  NavigationMessageKey,
  | "closeMenu"
  | "homeLabel"
  | "menu"
  | "openMenu"
  | "primary"
  | "skip"
  | "switchLanguage"
  | "toggleSubmenu"
>;

function useNavigationLabel() {
  const t = useTranslations("navigation");

  return (item: NavigationItem) => t(item.labelKey);
}

const navigation: readonly NavigationItem[] = [
  { labelKey: "home", href: "/" },
  {
    labelKey: "about",
    href: "/about-us/",
    children: [
      { labelKey: "overview", href: "/about-us/#overview" },
      { labelKey: "team", href: "/about-us/#our_team" },
    ],
  },
  {
    labelKey: "accommodation",
    children: [
      { labelKey: "hotels", href: "/hotels/" },
      { labelKey: "apartments", href: "/service-apartments/" },
    ],
  },
  {
    labelKey: "restaurants",
    href: "/restaurants-banquet/",
    children: [
      { labelKey: "food", href: "/food-beverages/" },
      { labelKey: "asagao", href: "/asagao/" },
      {
        labelKey: "cafe",
        href: "/cafe-breeze/",
      },
      { labelKey: "meetings", href: "/meetings/" },
      { labelKey: "banquets", href: "/banquets/" },
      {
        labelKey: "locations",
        children: [
          { labelKey: "gurugram", href: "/gurugram/" },
          { labelKey: "newDelhi", href: "/new-delhi/" },
          { labelKey: "pune", href: "/pune/" },
        ],
      },
    ],
  },
  {
    labelKey: "otherServices",
    children: [
      { labelKey: "managedHousing", href: "/managed-housing/" },
      { labelKey: "partner", href: "/partner-with-us/" },
      { labelKey: "hospitality", href: "/hospitality-services/" },
    ],
  },
  {
    labelKey: "resources",
    children: [
      { labelKey: "news", href: "/blogs/news/" },
      { labelKey: "gallery", href: "/our-gallery/" },
      { labelKey: "blogs", href: "/blogs/" },
      { labelKey: "testimonials", href: "/testimonials/" },
      { labelKey: "faqs", href: "/faqs/" },
      { labelKey: "whistleblower", href: "/whistleblower-policy/" },
    ],
  },
  {
    labelKey: "careers",
    href: "/careers/",
  },
  { labelKey: "contact", href: "/contact-us/" },
];

const serviceHeaderPaths = new Set([
  "/contact-us",
  "/hospitality-services",
  "/managed-housing",
  "/partner-with-us",
]);

const restaurantHeaderPaths = new Set([
  "/asagao",
  "/banquets",
  "/cafe-breeze",
  "/food-beverages",
  "/gurugram",
  "/meetings",
  "/new-delhi",
  "/pune",
  "/restaurants-banquet",
]);

const overlayHeaderPaths = new Set([
  "/",
  "/about-us",
  "/blogs",
  "/blogs/news",
  "/faqs",
  "/hotels",
  "/our-gallery",
  "/blogs/search-listing",
  "/booking-confirmation",
  "/service-apartments",
  "/testimonials",
  "/thank-you",
  "/whistleblower-policy",
  ...restaurantHeaderPaths,
  ...serviceHeaderPaths,
]);

function Chevron({ cell = false }: { cell?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={
        cell
          ? "site-nav-chevron flex h-auto w-[60px] shrink-0 self-stretch items-center justify-center border-l border-rule nav:hidden"
          : "site-nav-chevron flex shrink-0 items-center justify-center nav:hidden"
      }
    >
      <svg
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
    </span>
  );
}

function NavigationLink({
  design,
  item,
  level,
}: {
  design?: SiteDesign;
  item: NavigationItem;
  level: number;
}) {
  const labelFor = useNavigationLabel();
  const className =
    level === 1
      ? `font-display flex min-h-[58px] items-center border-b border-rule px-[14px] text-[22px] leading-[1.2] font-normal text-ink transition-colors hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand nav:min-h-0 nav:justify-center nav:border-0 nav:px-[clamp(8px,0.833vw,10px)] nav:py-2.5 nav:text-center nav:font-sans nav:text-[clamp(13px,calc(0.25vw+10.5px),13.5px)] nav:leading-[1.4] nav:font-medium nav:tracking-[0.05em] ${item.children ? "pr-[60px]" : "pr-[14px]"} nav:text-white nav:hover:text-white/75 nav:focus-visible:outline-offset-2 nav:focus-visible:outline-white`
      : "block px-[15px] py-2.5 text-[14px] leading-[27.2px] text-ink transition-colors hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  if (!item.href) {
    return null;
  }

  const href = design
    ? addDesignReviewToHref(item.href, design)
    : item.href;

  return (
    <Link className={className} href={href}>
      {labelFor(item)}
    </Link>
  );
}

function NavigationItems({
  design,
  groupName,
  items,
  level = 1,
}: {
  design?: SiteDesign;
  groupName: string;
  items: readonly NavigationItem[];
  level?: number;
}) {
  const labelFor = useNavigationLabel();
  const t = useTranslations("navigation");
  const listClassName =
    level === 1
      ? "flex flex-col p-0 nav:flex-row nav:items-center nav:justify-start nav:gap-0"
      : level === 2
        ? "site-nav-submenu border-rule hidden border-t bg-surface px-5 py-2 nav:absolute nav:top-full nav:left-0 nav:min-w-[250px] nav:rounded-[10px] nav:border-0 nav:px-0 nav:py-5 nav:shadow-[0_2px_3px_2px_rgba(0,0,0,0.1)]"
        : "site-nav-submenu border-rule ml-3 hidden border-l px-4 py-1 nav:absolute nav:top-0 nav:left-full nav:ml-0 nav:min-w-[220px] nav:rounded-[10px] nav:border-0 nav:bg-surface nav:px-0 nav:py-2.5 nav:shadow-none";

  return (
    <ul className={listClassName}>
      {items.map((item) => (
        <li
          className="site-nav-entry relative nav:min-w-0"
          key={`${level}-${item.labelKey}`}
        >
          {item.children ? (
            <>
              {item.href ? (
                <NavigationLink design={design} item={item} level={level} />
              ) : null}
              <details
                className={
                  item.href
                    ? "site-nav-item contents"
                    : "site-nav-item relative"
                }
                name={`${groupName}-${level}`}
              >
                {item.href ? (
                  <summary
                    aria-label={t("toggleSubmenu", { label: labelFor(item) })}
                    className="site-nav-linked-toggle absolute top-0 right-0 z-10 flex h-[58px] w-[60px] cursor-pointer items-center justify-center border-l border-rule text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand nav:hidden"
                  >
                    <span className="site-nav-linked-back-label">
                      {labelFor(item)}
                    </span>
                    <Chevron />
                  </summary>
                ) : (
                  <summary
                    className={
                      level === 1
                        ? "site-nav-direct-toggle font-display flex h-[58px] cursor-pointer items-stretch justify-between border-b border-rule pl-[14px] text-[22px] leading-[1.2] font-normal text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand nav:h-auto nav:min-h-0 nav:items-center nav:justify-center nav:gap-0 nav:border-0 nav:px-[clamp(8px,0.833vw,10px)] nav:py-2.5 nav:text-center nav:font-sans nav:text-[clamp(13px,calc(0.25vw+10.5px),13.5px)] nav:leading-[1.4] nav:font-medium nav:tracking-[0.05em] nav:text-white nav:hover:text-white/75 nav:focus-visible:outline-offset-2 nav:focus-visible:outline-white"
                        : "flex cursor-pointer items-center justify-between py-2.5 pr-2 text-[15px] leading-5 text-ink hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    }
                  >
                    <span className="flex items-center">{labelFor(item)}</span>
                    <Chevron cell={level === 1} />
                  </summary>
                )}
              </details>
              <NavigationItems
                design={design}
                groupName={groupName}
                items={item.children}
                level={level + 1}
              />
            </>
          ) : (
            <NavigationLink design={design} item={item} level={level} />
          )}
        </li>
      ))}
    </ul>
  );
}

function DesignReviewNavigationItems({
  groupName,
  items,
}: {
  groupName: string;
  items: readonly NavigationItem[];
}) {
  const searchParams = useSearchParams();
  const review = resolveDesignReviewValues(searchParams.getAll("design"));

  return (
    <NavigationItems
      design={review.enabled ? review.design : undefined}
      groupName={groupName}
      items={items}
    />
  );
}

function SiteHeaderCurrent({
  showLanguageSwitcher = true,
}: {
  showLanguageSwitcher?: boolean;
}) {
  const t = useTranslations("navigation");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openMenuButtonRef = useRef<HTMLButtonElement>(null);
  const currentPath = usePathname();
  const pathname =
    currentPath === "/" ? currentPath : currentPath.replace(/\/$/, "");
  const serviceHeader = serviceHeaderPaths.has(pathname);
  const propertyHeader =
    pathname.startsWith("/hotels/") ||
    pathname.startsWith("/service-apartments/");
  const overlayHeader = overlayHeaderPaths.has(pathname) || propertyHeader;
  const overlayActive = overlayHeader && (!serviceHeader || !scrolled);

  useEffect(() => {
    if (!serviceHeader) {
      return;
    }

    const updateHeader = () => setScrolled(window.scrollY > 80);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    return () => window.removeEventListener("scroll", updateHeader);
  }, [serviceHeader]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const desktopQuery = window.matchMedia("(min-width: 60rem)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        dialogRef.current?.close();
      }
    };

    desktopQuery.addEventListener("change", handleBreakpointChange);

    return () =>
      desktopQuery.removeEventListener("change", handleBreakpointChange);
  }, [menuOpen]);

  const handleNavigationClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a")) {
      dialogRef.current?.close();
    }
  };

  const openMenu = (event: MouseEvent<HTMLButtonElement>) => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
      setMenuOpen(true);
      if (event.detail === 0) {
        closeMenuButtonRef.current?.focus();
      } else {
        dialogRef.current?.focus();
      }
    }
  };

  const closeMenu = () => {
    dialogRef.current?.close();
  };

  return (
    <header
      className={`site-header relative z-50 transition-colors ${
        overlayActive
          ? "bg-surface shadow-md shadow-black/10 md:absolute md:inset-x-0 md:top-0 md:bg-[linear-gradient(180deg,rgba(0,57,112,0.88)_0%,rgba(0,57,112,0.35)_75%,rgba(0,57,112,0)_100%)] md:shadow-none nav:inset-x-10 nav:top-5 nav:bg-none nav:bg-transparent"
          : serviceHeader
            ? "bg-surface shadow-md shadow-black/10 md:fixed md:inset-x-0 md:top-0"
            : "bg-surface shadow-md shadow-black/10 nav:mx-10 nav:mt-5 nav:mb-5"
      }`}
      data-overlay={overlayActive}
    >
      <a
        className="bg-surface text-brand focus-visible:outline-brand sr-only z-[60] rounded-sm px-4 py-2 font-semibold focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus-visible:outline-2 focus-visible:outline-offset-2"
        href="#main-content"
      >
        {t("skip")}
      </a>
      <div
        className={`flex min-h-[100px] w-full items-center gap-0 px-5 md:px-[30px] nav:min-h-[70px] ${
          serviceHeader && !overlayActive ? "nav:px-10" : "nav:px-0"
        }`}
      >
        <Link
          aria-label={t("homeLabel")}
          className={`shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 ${overlayActive ? "focus-visible:outline-brand md:focus-visible:outline-white" : "focus-visible:outline-brand"}`}
          href="/"
        >
          {overlayActive ? (
            <>
              <Image
                alt={t("homeLabel")}
                className="h-auto w-[140px] md:hidden"
                height={150}
                src="https://ahujaresidences.com/wp-content/uploads/2024/08/Ahuja-Logo_cropped.webp"
                width={299}
              />
              <Image
                alt=""
                aria-hidden="true"
                className="hidden h-auto w-[140px] md:block"
                height={150}
                src="https://ahujaresidences.com/wp-content/uploads/2025/01/ahija-new-white-logo.png"
                width={299}
              />
            </>
          ) : (
            <Image
              alt={t("homeLabel")}
              className="h-auto w-[140px]"
              height={150}
              src="https://ahujaresidences.com/wp-content/uploads/2024/08/Ahuja-Logo_cropped.webp"
              width={299}
            />
          )}
        </Link>

        <div className="hidden min-w-0 nav:ml-auto nav:flex nav:flex-1 nav:items-center nav:justify-end nav:pr-2.5 nav:pl-2.5 wide-nav:flex-none wide-nav:pr-[30px]">
          <nav
            aria-label={t("primary")}
            className="site-desktop-nav min-w-0 flex-[0_1_auto]"
            data-overlay={overlayActive}
          >
            <Suspense
              fallback={
                <NavigationItems
                  groupName="desktop-navigation"
                  items={navigation}
                />
              }
            >
              <DesignReviewNavigationItems
                groupName="desktop-navigation"
                items={navigation}
              />
            </Suspense>
          </nav>
          {showLanguageSwitcher ? (
            <Suspense fallback={null}>
              <LanguageSwitcher overlay={overlayActive} />
            </Suspense>
          ) : null}
        </div>
        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={t("openMenu")}
          className={`ml-auto flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-sm p-2 focus-visible:outline-2 focus-visible:outline-offset-2 nav:hidden ${
            overlayActive
              ? "text-brand focus-visible:outline-brand md:text-white md:focus-visible:outline-white"
              : "text-brand focus-visible:outline-brand"
          }`}
          onClick={openMenu}
          ref={openMenuButtonRef}
          type="button"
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
        </button>

        <dialog
          aria-label={t("menu")}
          className="site-mobile-dialog bg-surface fixed inset-y-0 left-0 z-[60] m-0 h-dvh max-h-none w-[250px] max-w-[calc(100%-4rem)] overflow-y-auto border-0 p-0 outline-none nav:hidden"
          id="primary-navigation"
          onClose={() => {
            setMenuOpen(false);
            window.requestAnimationFrame(() =>
              openMenuButtonRef.current?.focus(),
            );
          }}
          ref={dialogRef}
          tabIndex={-1}
        >
          <button
            aria-label={t("closeMenu")}
            className="site-mobile-menu-close text-muted flex h-[45px] w-full cursor-pointer items-center justify-end border-b border-rule pr-[22px] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand nav:hidden"
            onClick={closeMenu}
            ref={closeMenuButtonRef}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                d="M3 3l14 14M17 3 3 17"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            </svg>
          </button>
          <nav aria-label={t("primary")} onClick={handleNavigationClick}>
            <Suspense
              fallback={
                <NavigationItems
                  groupName="mobile-navigation"
                  items={navigation}
                />
              }
            >
              <DesignReviewNavigationItems
                groupName="mobile-navigation"
                items={navigation}
              />
            </Suspense>
            {showLanguageSwitcher ? (
              <div className="flex min-h-[58px] items-center border-b border-rule px-[14px] py-[7px]">
                <Suspense fallback={null}>
                  <LanguageSwitcher overlay={false} />
                </Suspense>
              </div>
            ) : null}
          </nav>
        </dialog>
      </div>
    </header>
  );
}

function SiteHeaderVariant({
  showLanguageSwitcher,
}: {
  showLanguageSwitcher?: boolean;
}) {
  const searchParams = useSearchParams();
  const review = resolveDesignReviewValues(searchParams.getAll("design"));

  return review.enabled && review.design === "new" ? (
    <SiteHeaderNew showLanguageSwitcher={showLanguageSwitcher} />
  ) : (
    <SiteHeaderCurrent showLanguageSwitcher={showLanguageSwitcher} />
  );
}

export function SiteHeader({
  showLanguageSwitcher = true,
}: {
  showLanguageSwitcher?: boolean;
}) {
  return (
    <Suspense
      fallback={
        <SiteHeaderCurrent showLanguageSwitcher={showLanguageSwitcher} />
      }
    >
      <SiteHeaderVariant showLanguageSwitcher={showLanguageSwitcher} />
    </Suspense>
  );
}
