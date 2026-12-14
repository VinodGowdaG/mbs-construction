
import type { Metadata } from "next";

import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryVideos from "@/components/gallery/GalleryVideos";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Construction Project Videos | PEB & Industrial Construction",

  description:
    "Watch MBS Constructions project videos featuring warehouses, Pre-Engineered Buildings (PEB), industrial sheds, roofing, steel fabrication, civil construction and drone walkthroughs across Bengaluru and Karnataka.",

  alternates: {
    canonical: "https://mbsconstructions.com/gallery/videos",
  },

  openGraph: {
    title: "Construction Project Videos | MBS Constructions",

    description:
      "Explore industrial construction, warehouse projects, PEB installation, roofing solutions and project execution videos by MBS Constructions.",

    url: "https://mbsconstructions.com/gallery/videos",

    siteName: "MBS Constructions",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MBS Constructions Project Videos",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Construction Project Videos | MBS Constructions",
    description:
      "Watch our completed industrial construction and PEB project videos across Karnataka.",
    images: ["/images/og-image.jpg"],
  },
};

export default function VideosPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Gallery", url: "/gallery" },
          { name: "Videos", url: "/gallery/videos" },
        ]}
      />

      <GalleryHero
        title="Construction Videos"
        description="Watch our completed warehouse, PEB, roofing, steel fabrication and industrial construction project videos."
      />

      <GalleryVideos />
    </>
  );
}
