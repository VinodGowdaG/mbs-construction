
import type { MetadataRoute } from "next";

const BASE_URL = "https://mbsconstructions.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",

        allow: "/",

        disallow: [
          "/api/",
          "/admin/",
        ],
      },
    ],

    sitemap: [
      `${BASE_URL}/sitemap.xml`,
      `${BASE_URL}/video-sitemap.xml`,
    ],
  };
}
