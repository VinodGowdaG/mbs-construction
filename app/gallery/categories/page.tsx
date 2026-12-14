
import type { Metadata } from "next";

import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryCategories from "@/components/gallery/GalleryCategories";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { siteConfig } from "@/lib/site";

const pageUrl = `${siteConfig.url}/gallery/categories`;

export const metadata: Metadata = {
  title: "Construction Project Categories",

  description:
    "Explore MBS Constructions projects categorized by warehouse construction, Pre-Engineered Buildings (PEB), industrial roofing, steel fabrication and civil construction across Bengaluru and Karnataka.",

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    title: "Construction Project Categories | MBS Constructions",

    description:
      "Discover our warehouse, PEB, industrial roofing, steel fabrication and civil construction project categories.",

    url: pageUrl,

    siteName: "MBS Constructions",

    locale: "en_IN",

    type: "website",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MBS Constructions Project Categories",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Construction Project Categories | MBS Constructions",

    description:
      "Explore industrial and commercial construction project categories across Bengaluru and Karnataka.",

    images: ["/images/og-image.jpg"],
  },
};

export default function CategoriesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Gallery", url: "/gallery" },
          { name: "Categories", url: "/gallery/categories" },
        ]}
      />

      <GalleryHero
        title="Project Categories"
        description="Browse our projects by warehouse construction, Pre-Engineered Buildings (PEB), industrial roofing, steel fabrication and civil construction categories across Bengaluru and Karnataka."
      />

      <GalleryCategories />
    </>
  );
}
