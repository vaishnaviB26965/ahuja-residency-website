import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      {
        destination: "/service-apartments/gurugram/",
        permanent: true,
        source: "/service-apartments/gurgoan",
      },
      {
        destination: "/service-apartments/gurugram/",
        permanent: true,
        source: "/service-apartments/gurgoan/",
      },
      {
        destination: "/service-apartments/delhi/",
        permanent: true,
        source: "/service-apartment/delhi",
      },
      {
        destination: "/service-apartments/delhi/",
        permanent: true,
        source: "/service-apartment/delhi/",
      },
      {
        destination: "/blogs/search-listing/",
        permanent: false,
        source: "/search",
      },
      {
        destination: "/blogs/search-listing/",
        permanent: false,
        source: "/search/",
      },
      {
        destination: "/banquets/",
        permanent: true,
        source: "/banquets-and-lawns",
      },
      {
        destination: "/banquets/",
        permanent: true,
        source: "/banquets-and-lawns/",
      },
      {
        destination: "/blogs/",
        permanent: true,
        source: "/blogs/blog",
      },
      {
        destination: "/blogs/",
        permanent: true,
        source: "/blogs/blog/",
      },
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
    ],
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default withNextIntl(withPayload(nextConfig));
