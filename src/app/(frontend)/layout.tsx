import type { Metadata } from "next";
import { Jost, Marcellus } from "next/font/google";
import "../globals.css";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

const marcellus = Marcellus({
  subsets: ["latin"],
  variable: "--font-marcellus",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Ahuja Residences",
  description:
    "A new brand-owned website for Ahuja Residences is in development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jost.variable} ${marcellus.variable}`}>
      <body className="font-sans">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
