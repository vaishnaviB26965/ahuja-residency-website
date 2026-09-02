import type { Metadata } from "next";
import {
  Archivo,
  Jost,
  Marcellus,
  Newsreader,
  Shippori_Mincho,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import "../../globals.css";
import "../../design-fonts.css";
import { DesignReviewToolbar } from "@/app/_components/DesignReviewToolbar";
import { isPublicLocale, publicLocales } from "@/i18n/locales";
import { metadataBase } from "@/i18n/page-metadata";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";
import "./_components/site-new-shell.css";

const jost = Jost({
  display: "swap",
  preload: false,
  subsets: ["latin"],
  variable: "--font-jost",
});

const marcellus = Marcellus({
  display: "swap",
  preload: false,
  subsets: ["latin"],
  variable: "--font-marcellus",
  weight: "400",
});

const archivo = Archivo({
  display: "swap",
  preload: false,
  subsets: ["latin"],
  variable: "--font-archivo",
});

const newsreader = Newsreader({
  axes: ["opsz"],
  display: "swap",
  preload: false,
  subsets: ["latin"],
  variable: "--font-newsreader",
});

const shipporiMincho = Shippori_Mincho({
  adjustFontFallback: false,
  display: "swap",
  fallback: ["Yu Mincho", "Hiragino Mincho ProN", "serif"],
  preload: false,
  subsets: ["latin"],
  variable: "--font-shippori-mincho",
  weight: "400",
});

export function generateStaticParams() {
  return publicLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isPublicLocale(locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "site" });

  return {
    description: t("description"),
    metadataBase,
    title: t("name"),
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isPublicLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages({ locale });

  return (
    <html
      lang={locale}
      className={`${jost.variable} ${marcellus.variable} ${archivo.variable} ${newsreader.variable} ${shipporiMincho.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { const values = new URLSearchParams(window.location.search).getAll("design"); if (values.length === 1 && values[0] === "new") document.documentElement.dataset.initialSiteDesign = "new"; })();`,
          }}
          id="initial-site-design"
        />
      </head>
      <body className="font-sans">
        <NextIntlClientProvider
          messages={{ navigation: messages.navigation }}
        >
          <SiteHeader />
          <Suspense fallback={null}>
            <DesignReviewToolbar locale={locale} />
          </Suspense>
          {children}
          <SiteFooter locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
