
import type { Metadata } from "next";

import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryImages from "@/components/gallery/GalleryImages";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

// Gallery Images SEO Metadata
export const metadata: Metadata = {
  title: "Construction Project Gallery | PEB & Warehouse Images",

  description:
    "Explore completed PEB buildings, warehouses, industrial sheds, civil construction, steel fabrication and roofing project images by MBS Constructions across Bengaluru and Karnataka.",

  alternates: {
    canonical: "https://mbsconstructions.com/gallery/images",
  },

  openGraph: {
    title: "Construction Project Gallery | MBS Constructions",

    description:
      "Explore our completed warehouse, PEB, industrial shed, steel fabrication and roofing construction projects.",

    url: "https://mbsconstructions.com/gallery/images",

    siteName: "MBS Constructions",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MBS Constructions Project Image Gallery",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Construction Project Gallery | MBS Constructions",
    description:
      "View completed PEB, warehouse, industrial and roofing construction projects across Karnataka.",
    images: ["/images/og-image.jpg"],
  },
};

export default function ImagesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Gallery", url: "/gallery" },
          { name: "Images", url: "/gallery/images" },
        ]}
      />

      <GalleryHero
        title="Project Images"
        description="Browse our completed warehouse, PEB, roofing, steel fabrication and industrial construction project images."
      />

      <GalleryImages />
    </>
  );
}
