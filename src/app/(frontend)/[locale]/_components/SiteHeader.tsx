"use client";

import type { SiteShellSettings } from "@/cms/site-settings-data";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";

import type { NavigationMessageKey } from "@/i18n/messages";
import { Link, usePathname } from "@/i18n/navigation";

import { LanguageSwitcher } from "./LanguageSwitcher";

type NavigationItem = {
  children?: readonly NavigationItem[];
  href: string;
  descriptionKey?: NavigationMessageKey;
  separatorBefore?: boolean;
  labelKey: NavigationMessageKey;
};

const navigationItems: readonly NavigationItem[] = [
  {
    children: [
      {
        href: "/about-us/",
        labelKey: "storyNew",
        descriptionKey: "storyDescription",
      },
      {
        href: "/our-team/",
        labelKey: "team",
        descriptionKey: "teamDescription",
      },
      {
        href: "/our-team/#sister-companies",
        labelKey: "sisterCompanies",
        descriptionKey: "sisterDescription",
        separatorBefore: true,
      },
    ],
    href: "/about-us/",
    labelKey: "about",
  },
  {
    children: [
      {
        href: "/blogs/search-listing/",
        labelKey: "allStays",
        descriptionKey: "allStaysDescription",
      },
      {
        href: "/hotels/",
        labelKey: "hotels",
        descriptionKey: "hotelsDescription",
      },
      { href: "/hotels/#coming-soon", labelKey: "upcoming" },
      {
        href: "/service-apartments/",
        labelKey: "apartments",
        descriptionKey: "apartmentsDescription",
      },
      {
        href: "/managed-housing/",
        labelKey: "managedHousing",
        descriptionKey: "managedHousingDescription",
      },
      { href: "/asagao/", labelKey: "asagao" },
    ],
    href: "/blogs/search-listing/",
    labelKey: "stay",
  },
  {
    children: [
      {
        href: "/food-beverages/",
        labelKey: "restaurantsNew",
        descriptionKey: "restaurantsDescription",
      },
      { href: "/cafe-breeze/", labelKey: "cafe" },
      { href: "/asagao/", labelKey: "asagao" },
      {
        href: "/restaurants-banquet/",
        labelKey: "eventsNew",
        descriptionKey: "eventsDescription",
      },
      { href: "/banquets/", labelKey: "oasis" },
    ],
    href: "/food-beverages/",
    labelKey: "diningEvents",
  },
  {
    children: [
      {
        href: "/blogs/",
        labelKey: "blogs",
        descriptionKey: "blogsDescription",
      },
      {
        href: "/blogs/news/",
        labelKey: "news",
        descriptionKey: "newsDescription",
      },
    ],
    href: "/blogs/",
    labelKey: "articles",
  },
];

export function SiteHeader({
  showLanguageSwitcher = true,
  settings,
}: {
  showLanguageSwitcher?: boolean;
  settings: SiteShellSettings;
}) {
  const t = useTranslations("navigation");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dismissedMenu, setDismissedMenu] = useState<NavigationMessageKey>();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const desktopQuery = window.matchMedia("(width > 73.75rem)");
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
    <header
      className="site-header-new relative z-50"
      data-tone={pathname === "/" ? "over" : undefined}
    >
      <a className="site-header-new-skip" href="#main-content">
        {t("skip")}
      </a>
      <div className="site-header-new-utility">
        <a href={settings.phone?.href ?? "tel:+918899770770"}>
          {settings.phone
            ? `${settings.phone.label} ${settings.phone.number}`
            : t("centralReservations")}
        </a>
        <div>
          <Link href="/faqs/">{t("help")}</Link>
          {showLanguageSwitcher ? <LanguageSwitcher overlay /> : null}
        </div>
      </div>
      <div className="site-header-new-bar">
        <Link
          aria-label={t("homeLabel")}
          className="site-header-new-logo"
          href="/"
        >
          <Image
            alt={t("homeLabel")}
            height={70}
            priority
            src={settings.primaryLogo ?? "/brand/ahuja-residences-logo.svg"}
            width={140}
          />
        </Link>

        <nav aria-label={t("primary")} className="site-header-new-desktop-nav">
          <ul>
            {navigationItems.map((item) => (
              <li
                data-dismissed={
                  dismissedMenu === item.labelKey ? true : undefined
                }
                key={item.labelKey}
                onFocusCapture={() => setDismissedMenu(undefined)}
                onMouseEnter={() => setDismissedMenu(undefined)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    event.preventDefault();
                    event.currentTarget.querySelector("a")?.focus();
                    setDismissedMenu(item.labelKey);
                  }
                }}
              >
                <Link href={item.href}>{t(item.labelKey)}</Link>
                {item.children ? (
                  <div className="site-header-new-panel">
                    {item.children.map((child) => (
                      <div key={child.labelKey}>
                        {child.separatorBefore ? (
                          <div
                            className="site-header-new-panel-separator"
                            aria-hidden="true"
                          />
                        ) : null}
                        <Link href={child.href}>
                          <span className="site-header-new-panel-title">
                            {t(child.labelKey)}
                          </span>
                          {child.descriptionKey ? (
                            <span className="site-header-new-panel-description">
                              {t(child.descriptionKey)}
                            </span>
                          ) : null}
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
          <Link className="site-header-new-cta" href="/blogs/search-listing/">
            {t("bookStay")}
          </Link>
        </nav>

        <div className="site-header-new-mobile-actions">
          <Link className="site-header-new-cta" href="/blogs/search-listing/">
            {t("bookMobile")}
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
          {navigationItems.map((item) =>
            item.children ? (
              <details
                className="site-header-new-mobile-group"
                key={item.labelKey}
              >
                <summary>
                  {t(item.labelKey)}
                  <span aria-hidden="true">+</span>
                </summary>
                <div>
                  {item.children.map((child) => (
                    <Link href={child.href} key={child.labelKey}>
                      {t(child.labelKey)}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <div className="site-header-new-mobile-group" key={item.labelKey}>
                <Link href={item.href}>{t(item.labelKey)}</Link>
              </div>
            ),
          )}
          <div className="site-header-new-mobile-utility">
            <a href={settings.phone?.href ?? "tel:+918899770770"}>
              {settings.phone
                ? `${settings.phone.label} ${settings.phone.number}`
                : t("centralReservations")}
            </a>
            <Link href="/faqs/">{t("help")}</Link>
            {showLanguageSwitcher ? <LanguageSwitcher overlay={false} /> : null}
          </div>
        </nav>
      </dialog>
    </header>
  );
}
