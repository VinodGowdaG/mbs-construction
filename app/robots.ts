
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const BASE_URL = siteConfig.url.replace(/\/+$/, "");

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
