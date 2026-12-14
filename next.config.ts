
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },

  compress: true,

  poweredByHeader: false,

  reactStrictMode: true,

  async redirects() {
    return [
      // Redirect removed individual project pages
      {
        source: "/projects/industrial-warehouse",
        destination: "https://mbsconstructions.com/projects",
        permanent: true,
      },
      {
        source: "/projects/peb-factory",
        destination: "https://mbsconstructions.com/projects",
        permanent: true,
      },
      {
        source: "/projects/logistics-warehouse",
        destination: "https://mbsconstructions.com/projects",
        permanent: true,
      },
      {
        source: "/projects/industrial-roofing",
        destination: "https://mbsconstructions.com/projects",
        permanent: true,
      },
      {
        source: "/projects/steel-structure",
        destination: "https://mbsconstructions.com/projects",
        permanent: true,
      },

      // Redirect www to non-www
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.mbsconstructions.com",
          },
        ],
        destination: "https://mbsconstructions.com/:path*",
        permanent: true,
      },
    ];
  },

  // Keep PDF brochures downloadable but not indexed
  async headers() {
    return [
      {
        source: "/brochures/:path*.pdf",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
