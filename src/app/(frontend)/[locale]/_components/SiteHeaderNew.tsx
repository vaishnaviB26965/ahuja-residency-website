"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";

import { addDesignReviewToHref } from "@/design-review";
import type { NavigationMessageKey } from "@/i18n/messages";
import { Link } from "@/i18n/navigation";

import { LanguageSwitcher } from "./LanguageSwitcher";

type RedesignNavigationItem = {
  children?: readonly RedesignNavigationItem[];
  href: string;
  labelKey: NavigationMessageKey;
};

const redesignNavigation: readonly RedesignNavigationItem[] = [
  {
    children: [
      { href: "/about-us/#overview", labelKey: "overview" },
      { href: "/about-us/#our_team", labelKey: "team" },
    ],
    href: "/about-us/",
    labelKey: "about",
  },
  {
    children: [
      { href: "/hotels/", labelKey: "hotels" },
      { href: "/service-apartments/", labelKey: "apartments" },
      { href: "/managed-housing/", labelKey: "managedHousing" },
    ],
    href: "/hotels/",
    labelKey: "stay",
  },
  {
    children: [
      { href: "/gurugram/", labelKey: "gurugram" },
      { href: "/new-delhi/", labelKey: "newDelhi" },
      { href: "/pune/", labelKey: "pune" },
    ],
    href: "/gurugram/",
    labelKey: "destinations",
  },
  {
    children: [
      { href: "/food-beverages/", labelKey: "food" },
      { href: "/meetings/", labelKey: "meetings" },
      { href: "/banquets/", labelKey: "banquets" },
    ],
    href: "/restaurants-banquet/",
    labelKey: "diningEvents",
  },
  { href: "/blogs/", labelKey: "blogs" },
];

function reviewHref(href: string) {
  return addDesignReviewToHref(href, "new");
}

export function SiteHeaderNew({
  showLanguageSwitcher = true,
}: {
  showLanguageSwitcher?: boolean;
}) {
  const t = useTranslations("navigation");
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const desktopQuery = window.matchMedia("(min-width: 60rem)");
    const closeAtDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        dialogRef.current?.close();
      }
    };

    desktopQuery.addEventListener("change", closeAtDesktop);
    return () => desktopQuery.removeEventListener("change", closeAtDesktop);
  }, [menuOpen]);

  const openMenu = (event: MouseEvent<HTMLButtonElement>) => {
    if (dialogRef.current?.open) {
      return;
    }

    dialogRef.current?.showModal();
    setMenuOpen(true);
    if (event.detail === 0) {
      closeButtonRef.current?.focus();
    }
  };

  const closeMenu = () => dialogRef.current?.close();

  return (
    <header className="site-header-new relative z-50">
      <a className="site-header-new-skip" href="#main-content">
        {t("skip")}
      </a>
      <div className="site-header-new-utility">
        <a href="tel:+918899770770">{t("centralReservations")}</a>
        <div>
          <Link href={reviewHref("/faqs/")}>{t("help")}</Link>
          {showLanguageSwitcher ? <LanguageSwitcher overlay /> : null}
        </div>
      </div>
      <div className="site-header-new-bar">
        <Link
          aria-label={t("homeLabel")}
          className="site-header-new-logo"
          href={reviewHref("/")}
        >
          <Image
            alt={t("homeLabel")}
            height={70}
            priority
            src="https://ahujaresidences.com/wp-content/uploads/2024/08/Ahuja-Logo_cropped.webp"
            width={140}
          />
        </Link>

        <nav aria-label={t("primary")} className="site-header-new-desktop-nav">
          <ul>
            {redesignNavigation.map((item) => (
              <li key={item.labelKey}>
                <Link href={reviewHref(item.href)}>{t(item.labelKey)}</Link>
                {item.children ? (
                  <div className="site-header-new-panel">
                    {item.children.map((child) => (
                      <Link href={reviewHref(child.href)} key={child.labelKey}>
                        {t(child.labelKey)}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
          <Link
            className="site-header-new-cta"
            href={reviewHref("/#find-a-stay")}
          >
            {t("findStay")}
          </Link>
        </nav>

        <div className="site-header-new-mobile-actions">
          <Link
            className="site-header-new-cta"
            href={reviewHref("/#find-a-stay")}
          >
            {t("findStay")}
          </Link>
          <button
            aria-controls="new-primary-navigation"
            aria-expanded={menuOpen}
            aria-label={t("openMenu")}
            onClick={openMenu}
            ref={openButtonRef}
            type="button"
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <dialog
        aria-label={t("menu")}
        className="site-header-new-dialog"
        id="new-primary-navigation"
        onClose={() => {
          setMenuOpen(false);
          window.requestAnimationFrame(() => openButtonRef.current?.focus());
        }}
        ref={dialogRef}
      >
        <button
          aria-label={t("closeMenu")}
          className="site-header-new-close"
          onClick={closeMenu}
          ref={closeButtonRef}
          type="button"
        >
          <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
            <path
              d="M3 3l14 14M17 3 3 17"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.5"
            />
          </svg>
        </button>
        <nav
          aria-label={t("primary")}
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) {
              closeMenu();
            }
          }}
        >
          {redesignNavigation.map((item) => (
            <div className="site-header-new-mobile-group" key={item.labelKey}>
              <Link href={reviewHref(item.href)}>{t(item.labelKey)}</Link>
              {item.children ? (
                <div>
                  {item.children.map((child) => (
                    <Link href={reviewHref(child.href)} key={child.labelKey}>
                      {t(child.labelKey)}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <div className="site-header-new-mobile-utility">
            <a href="tel:+918899770770">{t("centralReservations")}</a>
            <Link href={reviewHref("/faqs/")}>{t("help")}</Link>
            {showLanguageSwitcher ? <LanguageSwitcher overlay={false} /> : null}
          </div>
        </nav>
      </dialog>
    </header>
  );
}
