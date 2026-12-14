
import type { Metadata } from "next";

import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryMenu from "@/components/gallery/GalleryMenu";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

// Gallery SEO Metadata
export const metadata: Metadata = {
  title: "Construction Gallery | Project Photos & Videos",

  description:
    "Explore MBS Constructions project photos and videos showcasing PEB buildings, warehouses, industrial sheds, civil construction, steel fabrication and roofing solutions across Bengaluru and Karnataka.",

  alternates: {
    canonical: "https://mbsconstructions.com/gallery",
  },

  openGraph: {
    title: "Construction Gallery | MBS Constructions",

    description:
      "Discover our construction project photos and videos showcasing engineering excellence, industrial infrastructure and completed projects.",

    url: "https://mbsconstructions.com/gallery",

    siteName: "MBS Constructions",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MBS Constructions Project Gallery",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Construction Gallery | MBS Constructions",

    description:
      "Explore PEB, warehouse, industrial construction and roofing project photos and videos.",

    images: ["/images/og-image.jpg"],
  },
};

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "/",
          },
          {
            name: "Gallery",
            url: "/gallery",
          },
        ]}
      />

      <GalleryHero />

      <GalleryMenu />
    </>
  );
}
