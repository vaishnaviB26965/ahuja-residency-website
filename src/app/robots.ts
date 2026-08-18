import type { MetadataRoute } from "next";

import { siteOrigin } from "@/i18n/public-urls.mjs";

const privatePaths = ["/admin/", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    host: siteOrigin,
    rules: [
      {
        allow: "/",
        disallow: privatePaths,
        userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot"],
      },
      { disallow: "/", userAgent: "GPTBot" },
      { allow: "/", disallow: privatePaths, userAgent: "*" },
    ],
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}
