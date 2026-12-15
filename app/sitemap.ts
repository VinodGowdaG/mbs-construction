
import type { MetadataRoute } from "next";
import { services } from "@/data/servicesData";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const BASE_URL = siteConfig.url.replace(/\/+$/, "");

  // Main website pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/services`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/projects`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // Gallery pages
    {
      url: `${BASE_URL}/gallery`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/gallery/images`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/gallery/categories`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/gallery/videos`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/gallery/brochures`,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    // Dedicated video watch pages
    {
      url: `${BASE_URL}/videos`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/videos/construction`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/videos/roofing`,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // Contact page
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  // Automatically generate all service URLs
  const servicePages: MetadataRoute.Sitemap =
    services.map((service) => ({
      url: `${BASE_URL}/services/${service.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  // Combine static and service pages
  const allPages = [
    ...staticPages,
    ...servicePages,
  ];

  // Prevent duplicate URLs
  return Array.from(
    new Map(
      allPages.map((page) => [page.url, page])
    ).values()
  );
}
