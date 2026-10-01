import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { getVercelBlobImageHostname } from "./src/cms/vercel-blob.ts";
import { legacyPageRedirects } from "./src/i18n/legacy-page-redirects.ts";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

type RemotePattern = NonNullable<
  NonNullable<NextConfig["images"]>["remotePatterns"]
>[number];

function getVercelBlobImagePatterns(): RemotePattern[] {
  const hostname = getVercelBlobImageHostname();
  if (!hostname) {
    return [];
  }

  return [
    {
      hostname,
      pathname: "/**",
      protocol: "https",
    },
  ];
}

function redirectWithSlashVariants(
  source: string,
  destination: string,
  permanent = true,
) {
  return [source, `${source}/`].map((variant) => ({
    destination,
    permanent,
    source: variant,
  }));
}

const nextConfig: NextConfig = {
  // Keep proxy decisions on the public URL so next-intl's internal `/en`
  // rewrite is not mistaken for an explicit default-locale request.
  outputFileTracingIncludes: {
    "/*": [
      "./node_modules/.pnpm/@img+sharp-libvips-linux-x64@*/node_modules/@img/sharp-libvips-linux-x64/**/*",
      "./node_modules/.pnpm/@img+sharp-linux-arm64@*/node_modules/@img/sharp-linux-arm64/**/*",
      "./node_modules/.pnpm/@img+sharp-libvips-linux-arm64@*/node_modules/@img/sharp-libvips-linux-arm64/**/*",
    ],
    "/sitemap.xml": ["./src/i18n/public-routes.txt"],
  },
  skipProxyUrlNormalize: true,
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      ...legacyPageRedirects,
      ...redirectWithSlashVariants(
        "/service-apartments/gurgoan",
        "/service-apartments/gurugram/",
      ),
      ...redirectWithSlashVariants(
        "/service-apartment/delhi",
        "/service-apartments/delhi/",
      ),
      ...redirectWithSlashVariants(
        "/search",
        "/blogs/search-listing/",
        false,
      ),
      ...redirectWithSlashVariants("/banquets-and-lawns", "/banquets/"),
      ...redirectWithSlashVariants("/blogs/blog", "/blogs/"),
      ...redirectWithSlashVariants(
        "/ja/banquets-and-lawns",
        "/ja/banquets/",
      ),
      ...redirectWithSlashVariants("/ja/blogs/blog", "/ja/blogs/"),
      ...redirectWithSlashVariants(
        "/ja/blogs/%E6%A4%9C%E7%B4%A2%E3%83%AA%E3%82%B9%E3%83%88",
        "/ja/blogs/search-listing/",
      ),
      ...redirectWithSlashVariants(
        "/ja/web-stories",
        "/web-stories/",
      ),
      ...redirectWithSlashVariants(
        "/ja/web-stories/:slug",
        "/web-stories/:slug/",
      ),
      ...redirectWithSlashVariants(
        "/ja/%E3%83%9B%E3%83%86%E3%83%AB/:slug",
        "/ja/hotels/:slug/",
      ),
    ];
  },
  images: {
    remotePatterns: [
      {
        hostname: "ahujaresidences.com",
        pathname: "/wp-content/uploads/**",
        protocol: "https",
      },
      {
        hostname: "ahujaresidences.com",
        pathname:
          "/wp-content/plugins/translatepress-multilingual/assets/flags/**",
        protocol: "https",
      },
      {
        hostname: "digitactix.co.in",
        pathname: "/clients/ahuja/wp-content/uploads/**",
        protocol: "https",
      },
      ...getVercelBlobImagePatterns(),
    ],
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default withNextIntl(withPayload(nextConfig));
