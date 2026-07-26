import type { Metadata } from "next";
import "../globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
