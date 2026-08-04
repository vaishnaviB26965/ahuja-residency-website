import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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

export default withPayload(nextConfig);
