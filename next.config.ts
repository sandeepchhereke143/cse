import type { NextConfig } from "next";
import { redirectMap } from "./content/redirects";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pg"],
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return redirectMap;
  },
  async headers() {
    return [
      {
        source: "/api/enquiry",
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      },
      {
        source: "/api/enquiry/",
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      },
      {
        source: "/photos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
